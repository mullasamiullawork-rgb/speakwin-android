/* SpeakWin practice modes + free-talk topics. All text original. */
(function (global) {
  "use strict";
  var MODES = [
    { id: "explain", title: "Explain a Concept", desc: "Break a topic down simply, step by step.", color: "#37B6CD", icon: "book",
      prompts: [
        { id: "ex1", sec: 60, title: "Explain photosynthesis simply", prompt: "Explain photosynthesis to a Class 5 student in under a minute. Use a simple example from a plant near your home.", starters: ["Photosynthesis means ...", "For example, a leaf ...", "So in simple words, ..."], words: ["sunlight", "leaf", "food", "air", "simple words"] },
        { id: "ex2", sec: 60, title: "How does UPI work?", prompt: "Explain how paying by UPI works, from opening the app to the money reaching the other person.", starters: ["First, I open ...", "Then the amount is sent ...", "Finally, the other person receives ..."], words: ["open", "scan", "amount", "bank", "confirm"] },
        { id: "ex3", sec: 120, title: "Teach a Class 10 idea", prompt: "Pick one idea from your studies and teach it to a younger student. Give one example and one common mistake to avoid.", starters: ["Today I will explain ...", "A common mistake is ...", "Let me give an example ..."], words: ["idea", "example", "mistake", "because", "remember"] },
        { id: "ex4", sec: 60, title: "Explain your app idea", prompt: "Explain one app you would like to build: who it helps, what it does, and why it is useful.", starters: ["My app helps ...", "It does three things ...", "It is useful because ..."], words: ["helps", "feature", "useful", "user", "save time"] }
      ] },
    { id: "present", title: "Give Presentation", desc: "Practise your opening hook, body and close.", color: "#F59B4C", icon: "board",
      prompts: [
        { id: "pr1", sec: 120, title: "Present: save water at home", prompt: "Give a 2-minute presentation on saving water at home. Open with a strong line, give three points, then close clearly.", starters: ["Have you ever thought ...?", "My first point is ...", "To conclude, ..."], words: ["hook", "point", "reason", "example", "conclude"] },
        { id: "pr2", sec: 60, title: "Present: your school", prompt: "Present your school or college in one minute: its best facilities, one teacher you respect, and one improvement you want.", starters: ["Welcome everyone. Today I will talk about ...", "One facility I like is ...", "Finally, I wish ..."], words: ["welcome", "facility", "respect", "improve", "proud"] },
        { id: "pr3", sec: 120, title: "Present: a festival", prompt: "Present a festival celebrated near your home. How is it prepared, what happens on the day, and what does it teach us?", starters: ["Every year, we celebrate ...", "The preparation begins ...", "This festival teaches us ..."], words: ["celebrate", "prepare", "tradition", "teach", "together"] },
        { id: "pr4", sec: 60, title: "Present: healthy habits", prompt: "Present healthy habits for students. Give a hook, three habits, and a closing line that motivates the audience.", starters: ["Small habits make a big difference ...", "First, ... Second, ... Third, ...", "Start today with ..."], words: ["habit", "daily", "energy", "small steps", "motivate"] }
      ] },
    { id: "debate", title: "Debate Talk", desc: "Argue a position and rebut counterpoints.", color: "#8BC34A", icon: "debate",
      prompts: [
        { id: "db1", sec: 120, title: "Phones in school: your side", prompt: "Argue for or against phones in school. Give two strong reasons, answer one counterpoint, and end with your judgement.", starters: ["I support this motion because ...", "Some may say ..., but ...", "My final judgement is ..."], words: ["motion", "support", "however", "counterpoint", "judgement"] },
        { id: "db2", sec: 60, title: "Online study vs classroom", prompt: "Take one side: online classes are better, or classroom learning is better. Support it with a real example from student life.", starters: ["In my experience, ...", "For instance, ...", "Therefore I believe ..."], words: ["better", "experience", "example", "therefore", "believe"] },
        { id: "db3", sec: 120, title: "Homework: less or more?", prompt: "Argue whether students get too much homework. Give your reasons and reply to the other side's strongest point.", starters: ["Too much homework leaves no time for ...", "On the other hand, ...", "Even so, I still believe ..."], words: ["too much", "pressure", "practice", "balance", "even so"] },
        { id: "db4", sec: 60, title: "Rebuttal practice", prompt: "Someone says 'English speaking is only for interviews.' Rebut that in one minute with two points and one example from daily life.", starters: ["I disagree because ...", "English is useful not only at work, but also ...", "For example, ..."], words: ["disagree", "daily life", "not only", "example", "experience"] }
      ] },
    { id: "shark", title: "Shark Tank", desc: "Pitch your business in 2 minutes — make every word count.", color: "#EC5B7A", icon: "bulb",
      prompts: [
        { id: "sh1", sec: 120, title: "Pitch: a study app", prompt: "Pitch a simple study app for students like you. What problem does it solve, who pays, and why will it grow?", starters: ["I am pitching ...", "The problem is ...", "We will earn money by ..."], words: ["problem", "solution", "customers", "growth", "pitch"] },
        { id: "sh2", sec: 120, title: "Pitch: a local service", prompt: "Invent a small local business for your town or village. Pitch its service, price, and first five customers.", starters: ["Our service is ...", "Each customer pays ...", "In my locality, the first customers will be ..."], words: ["service", "price", "local", "customers", "profit"] },
        { id: "sh3", sec: 60, title: "30-second elevator pitch", prompt: "Give a 30-second pitch about yourself: who you are, what you are learning, and what you can do. Fast and confident.", starters: ["Hello, I am ...", "I am learning ...", "I can help you with ..."], words: ["confident", "learning", "skill", "help", "goal"] },
        { id: "sh4", sec: 120, title: "Pitch: sell this bottle idea", prompt: "Pitch a reusable water bottle for students who forget theirs. Mention the problem, your design, and your price.", starters: ["Every student knows this problem ...", "Our bottle is special because ...", "We ask for ... to grow"], words: ["problem", "design", "price", "special", "demand"] }
      ] },
    { id: "tech", title: "Technical Interview", desc: "Answer technical questions under time pressure.", color: "#8B7CF0", icon: "code",
      prompts: [
        { id: "ti1", sec: 60, title: "Explain debugging", prompt: "In an interview, explain what debugging means and how you find and fix a bug step by step.", starters: ["Debugging means ...", "First I reproduce the problem ...", "Then I fix it and test again ..."], words: ["bug", "reproduce", "test", "fix", "step by step"] },
        { id: "ti2", sec: 60, title: "Why do you choose this field?", prompt: "Answer: why did you choose computers or technology? Give one personal reason and one skill you are building now.", starters: ["I chose this field because ...", "Right now I am learning ...", "My next step is ..."], words: ["chose", "interest", "skill", "learning", "career"] },
        { id: "ti3", sec: 120, title: "Describe a project", prompt: "Describe a small project you have worked on: the goal, your role, the tools you used, and what you learned from it.", starters: ["My project was about ...", "My role was ...", "I learned that ..."], words: ["project", "role", "tools", "learned", "result"] },
        { id: "ti4", sec: 60, title: "Explain an algorithm simply", prompt: "Explain one simple algorithm (for example, steps to make tea, or search in a list) in clear steps, like in a viva.", starters: ["An algorithm is a set of steps ...", "Step one is ...", "Finally, ..."], words: ["steps", "first", "then", "finally", "clear"] }
      ] },
    { id: "behav", title: "Behavioural Interview", desc: "Use the STAR method for HR-style questions.", color: "#7FC53F", icon: "people",
      prompts: [
        { id: "bi1", sec: 120, title: "A difficult situation (STAR)", prompt: "Tell about a difficult situation using STAR: the Situation, your Task, your Action, and the Result.", starters: ["The situation was ...", "My task was to ...", "I took action by ... The result was ..."], words: ["situation", "task", "action", "result", "learned"] },
        { id: "bi2", sec: 60, title: "A mistake you learned from", prompt: "Describe a mistake you made and what you changed afterwards. Use STAR and end with the lesson.", starters: ["Once I made a mistake ...", "I learned that ...", "Now I always ..."], words: ["mistake", "lesson", "change", "careful", "now"] },
        { id: "bi3", sec: 60, title: "Working in a team", prompt: "Give an example of teamwork using STAR. What was your role and how did the team finish together?", starters: ["Our team had to ...", "My role was ...", "Together we ..."], words: ["team", "role", "together", "support", "finish"] },
        { id: "bi4", sec: 60, title: "Your strength, with proof", prompt: "State one strength and prove it with a STAR example from school, home or work.", starters: ["My strength is ...", "For example, once ...", "This shows ..."], words: ["strength", "example", "proof", "show", "hard work"] }
      ] }
  ];
  var FREE_TOPICS = [
    "Talk about a small place near your home that makes you happy.",
    "Describe the best meal you ate this month.",
    "If you could visit any city in India tomorrow, where would you go and why?",
    "Talk about a person who influenced you, without naming anyone famous.",
    "Describe your perfect free evening at home.",
    "What would you do with one extra hour every day?",
    "Talk about a song, video or story you enjoyed recently.",
    "Describe how your village, town or city changes during festivals.",
    "Talk about a skill you want to learn in the next year.",
    "Describe a rainy day you remember clearly.",
    "What is one thing you are proud of, however small?",
    "Talk about your plans for the coming weekend."
  ];
  function modeById(id) { for (var i = 0; i < MODES.length; i++) { if (MODES[i].id === id) return MODES[i]; } return null; }
  var api = { MODES: MODES, FREE_TOPICS: FREE_TOPICS, modeById: modeById };
  if (typeof module !== "undefined" && module.exports) { module.exports = api; }
  global.SpeakModes = api;
})(typeof window !== "undefined" ? window : this);
