// Module 3 vocabulary cards: added to the Reading lessons, plus Lesson 3 (3D Printing, vocabulary).
(function () {
const LS = window.LESSONS || [];
const tv = LS.find(l => l.id === "tv"), lions = LS.find(l => l.id === "lions");

/* ---------- Week 1: The Boy Who Invented TV ---------- */
if (tv) {
  const TALK = {
    haphazardly: "How would your teacher react if your books and papers were spread haphazardly across your desk? Why?",
    captivated: "Think about a time when you were captivated by someone or something. What made it so captivating to you?",
    appealing: "What would be an appealing way to spend a Saturday afternoon? How could you make your classroom more appealing?",
    orderly: "Why is it important for students to leave a building in an orderly manner during an emergency?",
    bombarded: "How are people bombarded with information in today’s world?",
    stimulated: "Think of a book, movie or performance that stimulated you. What were you stimulated to do?",
    crude: "Before you work on a project, why might it be helpful to make a crude drawing or outline?",
    dissect: "What can students learn when they dissect something in a science class?",
    precision: "What types of jobs or activities require a high degree of precision?",
    revolutionary: "Talk about a device or machine that is revolutionary. How did it change something people do?"
  };
  tv.vocab.forEach(v => { if (TALK[v.w]) v.talk = TALK[v.w]; if (v.w === "crude") v.ex2 = "The programmer used a series of crude sketches to explain his ideas for the phone app."; });
  tv.vocab.unshift(
    { w: "innovations", pos: "n.", d: "An innovation is a new idea or way of doing something.", simple: "New ideas or new ways of doing things.", ex: "Over time, scientific innovations have made television screens larger and flatter.", ctx: "Electronic television was one of the great innovations of the 1900s.", syl: "in·no·va·tions", ic: "bulb", src: "card", talk: "What were some important innovations of the 1990s and 2000s? What innovations could make things better at your school?" },
    { w: "blueprint", pos: "n.", d: "A blueprint is a plan or model of something.", simple: "A detailed plan or drawing.", ex: "A 3D printer requires a digital blueprint before it can create a product.", ctx: "Before building his invention, Philo needed a clear blueprint of how it would work.", syl: "blue·print", ic: "sketch", src: "card", talk: "Why might a blueprint be helpful? What would you like to draw up a blueprint of?" },
    { w: "manufacturer", pos: "n.", d: "A manufacturer is a business that makes goods for sale.", simple: "A company that makes things to sell.", ex: "A textile manufacturer makes cloth for clothing and furniture.", ctx: "Today, a television manufacturer can build thousands of TV sets every day.", syl: "man·u·fac·tur·er", ic: "rows", src: "card", talk: "Name a major manufacturer. What type of goods does it make? What could go wrong if you do not follow the manufacturer’s directions?" },
    { w: "advances", pos: "n.", d: "Advances in a particular area of study, such as technology or medicine, are improvements in that area.", simple: "Improvements in an area such as science or technology.", ex: "Huge advances in information technology, such as laptop computers and smartphones, were made during the 1990s and 2000s.", ctx: "Philo’s work led to huge advances in how people share news and stories.", syl: "ad·vanc·es", ic: "spark", src: "card", talk: "What are some advances in science or technology in the last ten years?" }
  );
  tv.mcq.push(
    ["What is an innovation?", ["a new idea or way of doing something", "an old tradition", "a broken machine", "a kind of television show"], 0, "An innovation is a new idea or way of doing something.", "", "vocab", "Recall"],
    ["What is a blueprint?", ["a plan or model of something", "a blue painting", "a finished product", "a type of printer ink"], 0, "A blueprint is a plan or model of something.", "", "vocab", "Recall"],
    ["What is a manufacturer?", ["a business that makes goods for sale", "a person who buys goods", "a shop assistant", "a machine that repairs TVs"], 0, "A manufacturer is a business that makes goods for sale.", "", "vocab", "Recall"],
    ["What are advances in technology?", ["improvements in technology", "problems with technology", "prices of technology", "old technology"], 0, "Advances are improvements in an area such as technology or medicine.", "", "vocab", "Recall"],
    ["Which word completes the sentence? “A 3D printer requires a digital ___ before it can create a product.”", ["blueprint", "manufacturer", "advances", "innovations"], 0, "A blueprint is the plan the printer follows.", "", "vocab", "Understanding"],
    ["Which word completes the sentence? “A textile ___ makes cloth for clothing and furniture.”", ["manufacturer", "blueprint", "innovation", "advances"], 0, "A manufacturer is a business that makes goods.", "", "vocab", "Understanding"],
    ["Which word completes the sentence? “Over time, scientific ___ have made television screens larger and flatter.”", ["innovations", "blueprints", "manufacturers", "households"], 0, "New ideas, or innovations, changed TV screens.", "", "vocab", "Understanding"],
    ["Why can Philo Farnsworth’s television be called an innovation?", ["It was a new way of sending pictures electronically.", "It copied an older television.", "It was made by a large manufacturer.", "It was a plan that was never built."], 0, "His all-electronic television was a new way of doing something.", "", "vocab", "Application"]
  );
  tv.tf.push(
    ["An innovation is an old idea that has not changed.", false, "An innovation is a new idea or way of doing something.", "", "vocab"],
    ["A blueprint is a plan or model of something.", true, "That is the meaning on the vocabulary card.", "", "vocab"],
    ["A manufacturer is a business that makes goods for sale.", true, "That is the meaning on the vocabulary card.", "", "vocab"],
    ["Advances in medicine are improvements in medicine.", true, "Advances are improvements in a particular area of study.", "", "vocab"]
  );
  tv.writing.push({ h: "Vocabulary in your own sentences", ref: "Vocabulary cards", q: "Use the words innovations, blueprint, manufacturer and advances in sentences of your own. You can write about Philo Farnsworth, television, or technology you use every day.", m: null, note: "Your own sentences: check that each word is used with its correct meaning.", min: 35, keys: ["innovation", "blueprint", "manufacturer", "advances"] });
}

/* ---------- Week 2: Lions No Match ---------- */
if (lions) {
  lions.vocab.forEach(v => {
    if (v.w === "household") { v.talk = "How many people are part of your household? How is your household the same as your partner’s? How is it different?"; v.src = "card"; v.syl = "house·holds"; }
    if (v.w === "livestock") { v.talk = "What are some examples of livestock? What resources do these animals supply? What makes livestock different from pets?"; v.src = "card"; v.syl = "live·stock"; }
  });
  lions.mcq.push(
    ["Which of these are examples of livestock?", ["cattle and sheep", "lions and hyenas", "cats and dogs", "elephants and zebras"], 0, "Livestock are farm animals, such as cattle and sheep.", "", "vocab", "Understanding"],
    ["What makes livestock different from pets such as cats and dogs?", ["Livestock are kept on a farm and supply resources such as milk, meat or wool.", "Livestock live inside houses.", "Livestock are wild animals.", "Livestock cannot be cared for by people."], 0, "Livestock are farm animals kept for what they supply.", "", "vocab", "Analysis"]
  );
  lions.tf.push(
    ["A household is all the people who live together in a house.", true, "That is the meaning on the vocabulary card.", "", "vocab"],
    ["Pet cats and dogs are examples of livestock.", false, "Livestock are farm animals, such as cattle and sheep.", "", "vocab"]
  );
  lions.writing.push({ h: "Talk about it: households and livestock", ref: "Vocabulary cards", q: "Answer in complete sentences: How many people are part of your household? Then name two kinds of livestock and explain what resources they supply.", m: null, note: "Your own answer: use the words household and livestock correctly.", min: 30, keys: ["household", "livestock"] });
}

/* ---------- Week 3: 3D Printing (vocabulary lesson) ---------- */
const V3 = [
  { w: "sterile", pos: "adj.", d: "Something that is totally sterile is very clean and free from bacteria.", simple: "Completely clean and free from germs.", ex: "Dentists use sterile medical instruments during dental procedures.", ctx: "Nurses keep their tools sterile so that patients do not get infections.", syl: "ster·ile", ic: "spark", talk: "How would you make devices sterile? Why is it important to have sterile tools in the medical field?" },
  { w: "artery", pos: "n.", d: "An artery is a blood vessel (one of many) that carries oxygen-filled blood from the heart to every part of the body.", simple: "A blood vessel that carries blood away from the heart.", ex: "The largest artery is the aorta, the main high-pressure pipeline connected to the heart’s left chamber.", ctx: "The doctor checked the artery in her wrist to feel her pulse.", syl: "ar·ter·y", ic: "heart", talk: "What is the role of an artery? How can you help keep your arteries clear and healthy?" },
  { w: "abdomen", pos: "n.", d: "The abdomen is the part of the body that contains the stomach and digestive organs.", simple: "The belly area that holds the stomach.", ex: "In a human body, the abdomen is the area between the chest and hips that contains the stomach, small intestine, large intestine, liver, gallbladder, pancreas, and spleen.", ctx: "After the big meal, Sami felt a pain in his abdomen.", syl: "ab·do·men", ic: "target", talk: "What are the functions of the different organs in the abdomen? What could you do to strengthen your abdominal muscles?" },
  { w: "efficacy", pos: "n.", d: "The efficacy of something is its effectiveness and ability to do what it should.", simple: "How well something works.", ex: "Once we finished our new invention, we needed to test the efficacy of the product.", ctx: "Scientists ran many tests to prove the efficacy of the new medicine.", syl: "ef·fi·ca·cy", ic: "target", talk: "How do you think companies test the efficacy of a car’s safety features? How can you determine the efficacy of a science project?" },
  { w: "replicate", pos: "v.", d: "If you replicate something, you do or make it in the exact same way as the original.", simple: "To copy something exactly.", ex: "The students tried to replicate the experiment that the teacher had demonstrated.", ctx: "The artist tried to replicate the ancient statue for the museum shop.", syl: "rep·li·cate", ic: "rows", talk: "What is a piece of art, a song or a dance you wish you could replicate?" },
  { w: "integrated", pos: "v.", d: "If you have integrated one thing with another, the two have been closely linked or form part of the same system.", simple: "Joined together so they work as one.", ex: "She has integrated her cell phone and her computer to work together.", ctx: "The new car has a screen integrated into the dashboard.", syl: "in·te·grat·ed", ic: "cut", talk: "What changes have been integrated into your community in recent years?" },
  { w: "amateur", pos: "n.", d: "An amateur does something as a hobby and not as a job.", simple: "Someone who does something for fun, not as a job.", ex: "In his free time, my brother is an amateur in photography.", ctx: "My uncle is an amateur cook who loves trying new recipes on weekends.", syl: "am·a·teur", ic: "eye", talk: "What would you photograph or cook if you were an amateur? What are you considered an amateur at?" },
  { w: "prosthetics", pos: "n.", d: "Prosthetics are parts of the body that are artificial and are used to replace natural ones.", simple: "Artificial body parts that replace natural ones.", ex: "With the advancement in prosthetics, this man is active again with his new prosthetic leg.", ctx: "Modern prosthetics help many athletes run and swim again.", syl: "pros·thet·ics", ic: "spark", talk: "Why do some people need prosthetics? How might their lives be different without them?" },
  { w: "liable", pos: "adj.", d: "If you are liable for something, you are responsible or accountable for it.", simple: "Responsible for something.", ex: "When my mother saw what the dog had done, she said my brother was liable for the mess because he was supposed to be watching the dog.", ctx: "If you break a library book, you are liable for the cost of a new one.", syl: "li·a·ble", ic: "q", talk: "How are people liable for the actions of their pets? Should you be liable if your dog ate your homework?" }
].map(v => ({ ...v, src: "card" }));
const blankOf = v => { const re = new RegExp(`\\b${v.w}\\b`, "i"); const m = v.ex.match(re); return m ? [v.ex.slice(0, m.index).trim().replace(/\b(a|an)$/i, "a/an"), v.ex.slice(m.index + m[0].length).replace(/^\s*/, " ").replace(/^ ([.,;:!?])/, "$1")] : null; };
const others = (v, n) => V3.filter(x => x !== v).slice(0, 9).sort((a, b) => ((a.w.length * 7 + v.w.length) % 9) - ((b.w.length * 7 + v.w.length) % 9)).slice(0, n);
const print3d = {
  id: "print3d", art: "print",
  title: "3D Printing", shortTitle: "3D Printing",
  sub: "Vocabulary for this week’s reading", author: "",
  vocabOnly: true,
  tags: { vocab: "Word meanings", context: "Words in context", use: "Using the words" },
  objectives: ["Learn the meaning, syllables and pronunciation of nine new words.", "Use context to choose the correct word for a sentence.", "Use each word correctly in sentences of your own.", "Discuss the words with a partner using the Collaborative Discussion questions."],
  mainIdea: "Learn the nine vocabulary words for this week’s reading, 3D Printing, before and while you read.",
  summary: [],
  groups: [
    ["The body and medicine", ["sterile", "artery", "abdomen", "prosthetics"]],
    ["How well things work", ["efficacy", "replicate", "integrated"]],
    ["People and responsibility", ["amateur", "liable"]]
  ],
  characters: [], timeline: [], facts: [], map: [],
  tips: ["Say each word in syllables, then spell it.", "Learn the card sentence for each word; it shows the word used correctly.", "Watch for the two words that describe people: an amateur does something as a hobby; someone liable is responsible.", "Efficacy means how well something works, not how fast it works."],
  vocab: V3,
  mcq: [
    ...V3.map((v, i) => [`What does ${v.w} mean?`, [v.simple, ...others(v, 3).map(x => x.simple)], 0, v.d, "", "vocab", i % 3 === 2 ? "Understanding" : "Recall"]),
    ...V3.map(v => { const b = blankOf(v); return [`Which word completes the sentence? “${b ? `${b[0]} ___${b[1]}` : v.ex}”`, [v.w, ...others(v, 3).map(x => x.w)], 0, `${v.w}: ${v.simple}`, "", "context", "Understanding"]; }),
    ["Which word describes a person who takes photographs only as a hobby?", ["amateur", "manufacturer", "liable", "sterile"], 0, "An amateur does something as a hobby, not as a job.", "", "use", "Application"],
    ["A doctor wants to know whether a new treatment really works. What is the doctor testing?", ["its efficacy", "its artery", "its abdomen", "its prosthetics"], 0, "Efficacy is how well something does what it should.", "", "use", "Application"],
    ["Which object is most likely to need to be sterile?", ["a surgeon’s scalpel", "a garden spade", "a football", "a pencil case"], 0, "Medical tools must be free from bacteria.", "", "use", "Application"],
    ["Which body part is found in the abdomen?", ["the stomach", "the brain", "the lungs", "the eyes"], 0, "The abdomen contains the stomach and digestive organs.", "", "use", "Application"],
    ["Which sentence uses replicate correctly?", ["The class tried to replicate the teacher’s experiment step by step.", "The doctor replicated the patient’s artery.", "She replicated sterile for her homework.", "The amateur replicated liable."], 0, "Replicate means to do or make something exactly like the original.", "", "use", "Analysis"],
    ["Which word is the opposite of professional?", ["amateur", "liable", "sterile", "integrated"], 0, "A professional does something as a job; an amateur does it as a hobby.", "", "use", "Analysis"]
  ],
  tf: [
    ["Something sterile is very clean and free from bacteria.", true, "That is the meaning on the vocabulary card.", "", "vocab"],
    ["An artery carries blood from the heart to every part of the body.", true, "Arteries carry oxygen-filled blood away from the heart.", "", "vocab"],
    ["The abdomen is the part of the body that contains the brain.", false, "The abdomen contains the stomach and digestive organs.", "", "vocab"],
    ["Efficacy means how quickly something can be made.", false, "Efficacy is how effective something is, its ability to do what it should.", "", "vocab"],
    ["To replicate something is to make it in the exact same way as the original.", true, "That is the meaning on the vocabulary card.", "", "vocab"],
    ["Two things that are integrated work separately and are never linked.", false, "Integrated things are closely linked or part of the same system.", "", "vocab"],
    ["An amateur does something as a job and gets paid for it.", false, "An amateur does something as a hobby, not as a job.", "", "vocab"],
    ["Prosthetics are artificial body parts used to replace natural ones.", true, "That is the meaning on the vocabulary card.", "", "vocab"],
    ["If you are liable for something, you are responsible for it.", true, "Liable means responsible or accountable.", "", "vocab"]
  ],
  short: [
    ["What is the role of an artery?", "An artery carries oxygen-filled blood from the heart to every part of the body.", "use"],
    ["Why is it important to have sterile tools in the medical field?", "Sterile tools are free from bacteria, so they help stop patients from getting infections.", "use"],
    ["Why do some people need prosthetics?", "Prosthetics replace a natural body part that is missing or does not work, so people can move and live more actively.", "use"],
    ["How is an amateur different from a professional?", "An amateur does something as a hobby, while a professional does it as a job.", "use"],
    ["How could you determine the efficacy of a science project?", "Test whether it does what it is supposed to do and check the results carefully.", "use"],
    ["Give an example of two things that are integrated.", "A cell phone and a computer can be integrated so they work together.", "use"],
    ["When might a person be liable for a mess?", "When they were responsible for preventing it, such as a brother who was supposed to be watching the dog.", "use"]
  ],
  critical: V3.map(v => v.talk),
  criticalGuide: "These are the Collaborative Discussion questions from the vocabulary cards. Strong answers use the vocabulary word correctly and give a specific example.",
  fill: V3.map(v => { const b = blankOf(v); return b ? [b[0], b[1], [v.w]] : null; }).filter(Boolean),
  order: [],
  writing: [
    { h: "Words for the body and medicine", ref: "Vocabulary cards", q: "Write one sentence for each word: sterile, artery, abdomen and prosthetics.", m: null, note: "Your own sentences: check that each word is used with its correct meaning.", min: 30, keys: ["sterile", "artery", "abdomen", "prosthetic"] },
    { h: "Words for how well things work", ref: "Vocabulary cards", q: "Write one sentence for each word: efficacy, replicate and integrated.", m: null, note: "Your own sentences: check that each word is used with its correct meaning.", min: 24, keys: ["efficacy", "replicate", "integrated"] },
    { h: "Words for people and responsibility", ref: "Vocabulary cards", q: "Write one sentence for each word: amateur and liable. Then explain what you are an amateur at.", m: null, note: "Your own sentences: check that each word is used with its correct meaning.", min: 25, keys: ["amateur", "liable"] }
  ]
};
window.LESSONS = LS.concat([print3d]);
})();
