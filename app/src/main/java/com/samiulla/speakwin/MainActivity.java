package com.samiulla.speakwin;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.media.AudioManager;
import android.media.MediaPlayer;
import android.media.MediaRecorder;
import android.os.Build;
import android.os.Bundle;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import org.json.JSONObject;

import java.io.File;
import java.util.ArrayList;

/**
 * SpeakWin shell: a single WebView UI with a small native bridge.
 * The bridge provides exactly what a WebView cannot do alone on Android:
 * microphone recording (MediaRecorder), on-device playback (MediaPlayer),
 * and speech-to-text via Android's SpeechRecognizer. Everything else
 * (UI, prompts, scoring, history) lives in the web assets and works offline.
 */
public class MainActivity extends Activity {

    private WebView webView;
    private MediaRecorder recorder;
    private MediaPlayer player;
    private SpeechRecognizer recognizer;
    private boolean recording = false;
    private boolean recognizerWanted = false;
    private long recordStartMs = 0;
    private String currentAudioName = null;
    private final StringBuilder finalText = new StringBuilder();
    private static final int REQ_MIC = 4211;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        webView = new WebView(this);
        webView.setBackgroundColor(Color.parseColor("#F2EFE9"));
        WebSettings s = webView.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(true);
        s.setAllowContentAccess(false);
        s.setBuiltInZoomControls(false);
        s.setDisplayZoomControls(false);
        s.setSupportZoom(false);
        s.setUseWideViewPort(true);
        s.setLoadWithOverviewMode(true);
        webView.setWebViewClient(new WebViewClient());
        webView.addJavascriptInterface(new Bridge(), "SpeakWinNative");
        webView.loadUrl("file:///android_asset/index.html");
        setContentView(webView);
    }

    private void js(String code) {
        runOnUiThread(() -> webView.evaluateJavascript(code, null));
    }

    private void callJs(String fn, String arg) {
        js("window.NativeBridge && window.NativeBridge." + fn + "(" + JSONObject.quote(arg) + ")");
    }

    private File recordingsDir() {
        File dir = new File(getFilesDir(), "recordings");
        if (!dir.exists()) dir.mkdirs();
        return dir;
    }

    private boolean hasMic() {
        return checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED;
    }

    /* ---------------- recording + recognizer ---------------- */

    private void startListening() {
        if (!SpeechRecognizer.isRecognitionAvailable(this)) {
            callJs("onRecognizerUnavailable", "Speech recognizer is not available on this phone. Recording still works — type what you said below.");
            return;
        }
        try {
            if (recognizer == null) {
                recognizer = SpeechRecognizer.createSpeechRecognizer(this);
                recognizer.setRecognitionListener(listener);
            }
            Intent intent = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
            intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
            intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE, "en-IN");
            intent.putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true);
            intent.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 5);
            intent.putExtra(RecognizerIntent.EXTRA_CALLING_PACKAGE, getPackageName());
            recognizer.startListening(intent);
        } catch (Exception e) {
            callJs("onRecognizerUnavailable", "Could not start speech recognition (" + e.getMessage() + "). Recording still works — type what you said below.");
        }
    }

    private final RecognitionListener listener = new RecognitionListener() {
        @Override public void onReadyForSpeech(Bundle params) {}
        @Override public void onBeginningOfSpeech() {}
        @Override public void onRmsChanged(float rmsdB) {}
        @Override public void onBufferReceived(byte[] buffer) {}
        @Override public void onEndOfSpeech() {}
        @Override public void onEvent(int eventType, Bundle params) {}

        @Override
        public void onPartialResults(Bundle partialResults) {
            ArrayList<String> m = partialResults.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
            if (m != null && !m.isEmpty()) {
                String text = finalText.toString().trim();
                String live = (text.isEmpty() ? "" : text + " ") + m.get(0).trim();
                callJs("onPartialTranscript", live);
            }
        }

        @Override
        public void onResults(Bundle results) {
            ArrayList<String> m = results.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
            if (m != null && !m.isEmpty()) {
                String seg = m.get(0).trim();
                if (!seg.isEmpty()) {
                    if (finalText.length() > 0) finalText.append(" ");
                    finalText.append(seg);
                }
                callJs("onPartialTranscript", finalText.toString().trim());
            }
            /* One recognizer pass usually ends after a pause; while the user is
               still recording, start the next pass so a 60s / 2min take can be
               transcribed in pieces. */
            if (recording && recognizerWanted) startListening();
        }

        @Override
        public void onError(int error) {
            String msg;
            switch (error) {
                case SpeechRecognizer.ERROR_NO_MATCH:
                case SpeechRecognizer.ERROR_SPEECH_TIMEOUT:
                    /* silence / no match: just listen again while recording */
                    if (recording && recognizerWanted) { startListening(); return; }
                    return;
                case SpeechRecognizer.ERROR_NETWORK:
                case SpeechRecognizer.ERROR_NETWORK_TIMEOUT:
                    msg = "Speech recognition needs network on this phone and the network failed. Recording still works — type what you said below.";
                    break;
                case SpeechRecognizer.ERROR_AUDIO:
                    msg = "Speech recognition audio error. Recording still works — type what you said below.";
                    break;
                case SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS:
                    msg = "Speech recognition was denied permission. Recording still works — type what you said below.";
                    break;
                case SpeechRecognizer.ERROR_RECOGNIZER_BUSY:
                    if (recording && recognizerWanted) {
                        new android.os.Handler().postDelayed(() -> { if (recording) startListening(); }, 600);
                        return;
                    }
                    return;
                default:
                    msg = "Speech recognition stopped (error " + error + "). Recording still works — type what you said below.";
                    break;
            }
            recognizerWanted = false;
            callJs("onRecognizerUnavailable", msg);
        }
    };

    private void stopRecognizer() {
        recognizerWanted = false;
        try {
            if (recognizer != null) {
                recognizer.stopListening();
                recognizer.cancel();
            }
        } catch (Exception ignored) {}
    }

    /* ---------------- JS bridge ---------------- */

    public class Bridge {

        @JavascriptInterface
        public boolean hasMicPermission() {
            return hasMic();
        }

        @JavascriptInterface
        public void requestMicPermission() {
            runOnUiThread(() -> requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, REQ_MIC));
        }

        @JavascriptInterface
        public boolean recognizerAvailable() {
            return SpeechRecognizer.isRecognitionAvailable(MainActivity.this);
        }

        /** Returns the audio file name on success, or an "ERROR: ..." string. */
        @JavascriptInterface
        public String startRecording() {
            if (!hasMic()) return "ERROR: microphone permission not granted";
            try {
                stopPlaybackInternal();
                if (recorder != null) { try { recorder.release(); } catch (Exception ignored) {} recorder = null; }
                String name = "rec_" + System.currentTimeMillis() + ".m4a";
                File out = new File(recordingsDir(), name);
                recorder = (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S)
                        ? new MediaRecorder(MainActivity.this)
                        : new MediaRecorder();
                recorder.setAudioSource(MediaRecorder.AudioSource.MIC);
                recorder.setOutputFormat(MediaRecorder.OutputFormat.MPEG_4);
                recorder.setAudioEncoder(MediaRecorder.AudioEncoder.AAC);
                recorder.setAudioEncodingBitRate(64000);
                recorder.setAudioSamplingRate(44100);
                recorder.setOutputFile(out.getAbsolutePath());
                recorder.prepare();
                recorder.start();
                recording = true;
                recognizerWanted = true;
                finalText.setLength(0);
                recordStartMs = System.currentTimeMillis();
                currentAudioName = name;
                startListening();
                return name;
            } catch (Exception e) {
                recording = false;
                return "ERROR: " + e.getMessage();
            }
        }

        /** Stops recording. Returns "<audioName>|<durationMs>|<transcriptSoFar>". */
        @JavascriptInterface
        public String stopRecording() {
            long dur = recordStartMs > 0 ? (System.currentTimeMillis() - recordStartMs) : 0;
            try {
                if (recorder != null) { recorder.stop(); recorder.release(); recorder = null; }
            } catch (Exception ignored) {}
            recording = false;
            stopRecognizer();
            String name = currentAudioName != null ? currentAudioName : "";
            return name + "|" + dur + "|" + finalText.toString().trim();
        }

        @JavascriptInterface
        public boolean playRecording(String name) {
            try {
                stopPlaybackInternal();
                File f = new File(recordingsDir(), name);
                if (!f.exists()) return false;
                player = new MediaPlayer();
                player.setAudioStreamType(AudioManager.STREAM_MUSIC);
                player.setDataSource(f.getAbsolutePath());
                player.prepare();
                player.setOnCompletionListener(mp -> callJs("onPlaybackEnded", "done"));
                player.start();
                return true;
            } catch (Exception e) {
                return false;
            }
        }

        @JavascriptInterface
        public void stopPlayback() { stopPlaybackInternal(); }

        @JavascriptInterface
        public boolean deleteRecording(String name) {
            if (name == null || name.isEmpty()) return true;
            try {
                File f = new File(recordingsDir(), name);
                return !f.exists() || f.delete();
            } catch (Exception e) { return false; }
        }
    }

    private void stopPlaybackInternal() {
        try {
            if (player != null) { player.stop(); player.release(); player = null; }
        } catch (Exception ignored) { player = null; }
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == REQ_MIC) {
            boolean granted = grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED;
            callJs(granted ? "onMicGranted" : "onMicDenied", granted ? "granted" : "denied");
        }
    }

    @Override
    public void onBackPressed() {
        /* Let the page handle back first (close a sub-view), else default. */
        final boolean[] handled = {false};
        runOnUiThread(() -> webView.evaluateJavascript(
                "(window.NativeBridge && window.NativeBridge.handleBack) ? String(window.NativeBridge.handleBack()) : 'false'",
                v -> {
                    if (!"true".equals(v)) superOnBack();
                }));
    }

    private void superOnBack() {
        try { super.onBackPressed(); } catch (Exception e) { finish(); }
    }

    @Override
    protected void onDestroy() {
        try { if (recording) new Bridge().stopRecording(); } catch (Exception ignored) {}
        stopPlaybackInternal();
        try { if (recognizer != null) { recognizer.destroy(); recognizer = null; } } catch (Exception ignored) {}
        if (webView != null) webView.destroy();
        super.onDestroy();
    }
}
