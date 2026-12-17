# SpeakWin

A solo, personal English speaking-practice Android app. SpeakWin is an
original app built for one person: no account, no institution login, no
backend and no API keys. Everything is stored only on the phone.

## What it does

- Welcome screen with an optional name stored on-device (no password, no login)
- Home: greeting + real speaking streak, Daily Quiz card, This Week's
  Challenge card (Mon-Sun), and a Recommended card that unlocks after
  3 completed weekly challenges, suggesting prompts from categories not
  yet tried
- Practice: Free Talk solo topics plus 6 practice modes (Explain a
  Concept, Give Presentation, Debate Talk, Shark Tank, Technical
  Interview, Behavioural Interview), each with original prompts
- Recording: real microphone recording + playback via Android APIs, and
  speech-to-text via Android's SpeechRecognizer (en-IN). If recognition
  is unavailable or fails, the recorder says so honestly and the typed
  transcript box is used - a transcript is never faked
- Practice score (basic): transparent on-device points for finishing
  the target time, speaking pace, fewer filler words, word variety and
  sentences. It is NOT an AI examiner score and makes no grammar or
  pronunciation claims. With no transcript, only completion is scored
- Challenge journey: past and current weekly challenges with date
  ranges; your first completed attempt's score is kept as that week's
  score, re-practising just adds attempts to history (no fake rank)
- Daily quiz: 5 questions a day from an offline question bank of
  settled facts (current affairs, polity/geography, science, economy,
  sports and logical reasoning). Same 5 all day, next set tomorrow.
  Immediate right/wrong feedback with a one-line explanation, a quiz
  streak, and a Revise list of wrong answers in Learn. The bank is
  frozen in the app build - it is not live news
- Learn: phrase bank with search, STAR and presentation guides, quiz
  Revise list
- Score: speaking history, streak and weekly trend kept clearly
  separate from quiz accuracy (no blended total)

## Honest limits

- Basic heuristic practice score only - not an official examiner, no
  grammar/pronunciation judgement
- Speech recognition depends on the phone, microphone permission and
  network; typed transcript fallback is always available
- Quiz bank is offline and frozen at build time - not live news
- Debug-signed builds only - not Play-ready
- Built and verified in CI; microphone/speaker behaviour on a specific
  phone is for the owner to check on-device

## Liquid glass adaptation and credit

The UI is a faithful Android adaptation of the liquid-glass design
language studied from Bilal Gursen's open-source repository
https://github.com/bilalgursen/liquid-glass (glass-card frosted faces
and rims, glass-button press swell, glass-tabs sliding lens in the
bottom navigation only, glass-input focus states, glass-search clear
button), also informed by the frosted glass cards of the Groww MTF
Explorer app. This is NOT the reference React/WebGL2 code running
verbatim: it is implemented with CSS backdrop blur, layered translucent
gradients, specular top highlights, thin bright borders, soft shadows
and spring-like transitions, which is the performant approach inside
this native Android WebView shell.

MIT License acknowledgement for the studied reference:
Copyright (c) 2026 Bilal Abdullah Gursen. See LICENSE below.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to
deal in the Software without restriction, including without limitation the
rights to use, copy, modify, merge, publish, distribute, sublicense, and/or
sell copies of the Software, subject to including the copyright notice and
this permission notice in all copies or substantial portions of the Software.

## Build

Requires JDK 17 and Android SDK 36.

    ./gradlew --no-daemon assembleDebug

CI runs the Node tests in tests/, builds the debug APK, verifies its
package (com.samiulla.speakwin), label (SpeakWin), classes.dex and
signer, and publishes it to the debug-latest pre-release as
SpeakWin-debug.apk.
