// Spelling lessons from the teacher's word lists.
// Types: "spell" = hear the word and type it; "pick" = choose from options.
(function () {
const LS = "Listen to the word, then type it.";
const CS = "Which word is spelled correctly?";
const sp = (w, s, ex, tag, lv) => ({ t: "spell", q: LS, s, o: [w], a: 0, say: w, ex, tag, lv });
const cs = (w, wrong, ex, tag, lv) => ({ t: "pick", q: CS, o: [w, ...wrong], a: 0, ex, tag, lv });
const pk = (q, s, o, a, ex, tag, lv) => ({ t: "pick", q, s, o, a, ex, tag, lv });

/* ---------- Prefixes il-, im-, in-, ir- ---------- */
const W1 = [
  ["illegal", "il + legal", "against the law", "Parking in front of the fire station is ___.", ["ilegal", "illegel", "ilegall"]],
  ["indent", "in + dent", "to start a line farther in from the margin", "Remember to ___ the first line of each paragraph.", ["endent", "indentt", "indint"]],
  ["imperfect", "im + perfect", "not perfect; having faults", "The vase was cheaper because it was ___.", ["inperfect", "imperfeck", "impurfect"]],
  ["irregular", "ir + regular", "not regular or even", "Child has an ___ plural: children.", ["iregular", "irreguler", "irregullar"]],
  ["inability", "in + ability", "the state of not being able", "His ___ to swim kept him out of the deep end.", ["inabilty", "enability", "inabillity"]],
  ["immobile", "im + mobile", "not able to move", "The cast kept her leg ___ for six weeks.", ["imobile", "immobil", "inmobile"]],
  ["inaudible", "in + audible", "too quiet to be heard", "Her whisper was almost ___.", ["inaudable", "inawdible", "innaudible"]],
  ["impatient", "im + patient", "not willing to wait calmly", "The ___ crowd waited for the gates to open.", ["impatiant", "inpatient", "impashient"]],
  ["individual", "in + dividual", "a single, separate person or thing", "Each ___ in the class gets a turn.", ["indivual", "individule", "indevidual"]],
  ["insecure", "in + secure", "not safe, or not confident", "The broken lock left the door ___.", ["insecur", "insequre", "incecure"]],
  ["impolite", "im + polite", "rude; not polite", "It is ___ to talk with your mouth full.", ["impolit", "inpolite", "impolight"]],
  ["illegible", "il + legible", "too messy to read", "His handwriting was so messy that it was ___.", ["ilegible", "illegable", "illegibal"]],
  ["irresistible", "ir + resistible", "too tempting to say no to", "The smell of fresh bread was ___.", ["iresistible", "irresistable", "irrisistible"]],
  ["impartial", "im + partial", "fair; not taking sides", "A referee must be ___.", ["inpartial", "impartal", "imparshal"]],
  ["illogical", "il + logical", "not making sense", "Leaving without a map was an ___ plan.", ["ilogical", "illogicle", "illogicall"]],
  ["inappropriate", "in + appropriate", "not suitable", "Flip-flops are ___ for a hike up a mountain.", ["inapropriate", "innappropriate", "inappropiate"]],
  ["improper", "im + proper", "not correct or suitable", "Using a knife as a screwdriver is ___.", ["inproper", "imporper", "impropper"]],
  ["ineffective", "in + effective", "not working well", "The old medicine was ___ against the cold.", ["inefective", "ineffectiv", "inneffective"]],
  ["immovable", "im + movable", "impossible to move", "The huge rock was ___.", ["inmovable", "immovible", "imovible"]],
  ["irrational", "ir + rational", "not reasonable or logical", "His fear of butterflies is ___.", ["irational", "irrasional", "irrationel"]]
];
const PFX = "Which prefix makes the opposite of the word?";
const pfx = (base, ans, ex, lv) => pk(PFX, `___${base}`, ["il-", "im-", "in-", "ir-"], ["il-", "im-", "in-", "ir-"].indexOf(ans), ex, "prefix", lv);
const prefixes = {
  id: "sp1", code: "Words 1", grade: "Grade 6", unit: "Prefixes",
  title: "Prefixes il-, im-, in- and ir-",
  tags: { spell: "Listen and spell", choose: "Correct spelling", prefix: "Choosing the prefix" },
  learn: {
    intro: "The prefixes il-, im-, in- and ir- usually mean “not”. Add the prefix to the base word without changing its spelling.",
    slides: [
      { t: "What the prefixes mean", rules: ["il-, im-, in- and ir- usually mean “not”. They turn a word into its opposite: legal → illegal, polite → impolite.", "Keep every letter of the base word. That is why some words have a double letter: il + legal = illegal, im + mobile = immobile, ir + regular = irregular."],
        ex: ["[[il|prefix]][[legal|base word]] = not legal", "[[im|prefix]][[patient|base word]] = not patient"] },
      { t: "Which prefix?", rules: ["Use il- before words that start with l.", "Use im- before words that start with m or p.", "Use ir- before words that start with r.", "Use in- before most other letters."],
        table: { head: ["Prefix", "Before", "Examples"], rows: [["il-", "l", "illegal, illegible, illogical"], ["im-", "m, p", "immobile, immovable, imperfect, impatient, impolite, impartial, improper"], ["ir-", "r", "irregular, irresistible, irrational"], ["in-", "most other letters", "inability, inaudible, insecure, inappropriate, ineffective"]] } },
      { t: "Watch out", rules: ["In indent and individual, in- does not mean “not”. Learn their spelling as whole words.", "Double letters come from the prefix meeting the base word: il + l, im + m, ir + r. Do not add a double letter anywhere else: inability, not innability."] },
      { t: "Word list", rules: ["Read each word, say it, then cover it and spell it."],
        table: { head: ["Word", "Parts", "Meaning"], rows: W1.map(w => [w[0], w[1], w[2]]) } }
    ]
  },
  qs: [
    ...W1.map((w, i) => sp(w[0], w[3], `${w[0]} (${w[1]}): ${w[2]}.`, "spell", i % 3 === 2 ? "hard" : "medium")),
    ...W1.map((w, i) => cs(w[0], w[4], `${w[0]} = ${w[1]}. ${w[2][0].toUpperCase() + w[2].slice(1)}.`, "choose", i % 4 === 3 ? "medium" : "easy")),
    pfx("legal", "il-", "Legal starts with l, so use il-: illegal.", "easy"),
    pfx("perfect", "im-", "Perfect starts with p, so use im-: imperfect.", "easy"),
    pfx("regular", "ir-", "Regular starts with r, so use ir-: irregular.", "easy"),
    pfx("ability", "in-", "Ability starts with a vowel, so use in-: inability.", "medium"),
    pfx("mobile", "im-", "Mobile starts with m, so use im-: immobile.", "medium"),
    pfx("audible", "in-", "Audible starts with a vowel, so use in-: inaudible.", "medium"),
    pfx("secure", "in-", "Secure starts with s, so use in-: insecure.", "medium"),
    pfx("legible", "il-", "Legible starts with l, so use il-: illegible.", "medium"),
    pfx("resistible", "ir-", "Resistible starts with r, so use ir-: irresistible.", "medium"),
    pfx("partial", "im-", "Partial starts with p, so use im-: impartial.", "medium"),
    pfx("logical", "il-", "Logical starts with l, so use il-: illogical.", "easy"),
    pfx("effective", "in-", "Effective starts with a vowel, so use in-: ineffective.", "hard"),
    pk("What does the prefix mean in impolite, illegal and irrational?", null, ["not", "again", "before", "very"], 0, "These prefixes usually mean not: impolite means not polite.", "prefix", "easy"),
    pk("In which word does in- NOT mean “not”?", null, ["indent", "insecure", "inaudible", "ineffective"], 0, "Indent means to start a line farther in. It does not mean not dent.", "prefix", "hard")
  ]
};

/* ---------- Plurals: -s, -es and f to v ---------- */
const W2 = [
  ["echoes", "echo", "o", "We heard the ___ of our voices in the cave.", ["echos", "echoies", "echoe’s"]],
  ["halves", "half", "f", "She cut the orange into two ___.", ["halfs", "halfes", "halvs"]],
  ["solos", "solo", "music", "Both singers performed ___ at the concert.", ["soloes", "soloies", "solo’s"]],
  ["leaves", "leaf", "f", "The ___ turn orange in autumn.", ["leafs", "leafes", "leavs"]],
  ["heroes", "hero", "o", "The firefighters were treated as ___.", ["heros", "heroies", "hero’s"]],
  ["cliffs", "cliff", "ff", "Birds nest on the steep ___ by the sea.", ["clives", "cliffes", "clifves"]],
  ["scarves", "scarf", "f", "We wore wool ___ on the cold morning.", ["scarfes", "scarvs", "scarvies"]],
  ["potatoes", "potato", "o", "Mom roasted ___ with garlic.", ["potatos", "potatoies", "potatoe"]],
  ["pianos", "piano", "music", "The music room has two ___.", ["pianoes", "pianoies", "piano’s"]],
  ["volcanoes", "volcano", "o", "Some ___ are still active today.", ["volcanoies", "volcanose", "volcanoe"]],
  ["sheriffs", "sheriff", "ff", "Two ___ rode into the old western town.", ["sherives", "sheriffes", "sherifves"]],
  ["calves", "calf", "f", "The cows and their ___ rested in the shade.", ["calfs", "calfes", "calvs"]],
  ["tomatoes", "tomato", "o", "We picked ripe ___ from the garden.", ["tomatos", "tomatoies", "tomatoe"]],
  ["cellos", "cello", "music", "The orchestra has four ___.", ["celloes", "celloies", "cello’s"]],
  ["wolves", "wolf", "f", "A pack of ___ howled at the moon.", ["wolfs", "wolfes", "wolvs"]],
  ["ratios", "ratio", "vowel", "We compared the ___ of boys to girls in each class.", ["ratioes", "ratioies", "ratio’s"]],
  ["stereos", "stereo", "vowel", "The shop sells radios and ___.", ["stereoes", "stereoies", "stereo’s"]],
  ["yourselves", "yourself", "f", "Please help ___ to some juice.", ["yourselfs", "yourselfes", "yourselvs"]],
  ["studios", "studio", "vowel", "The artists rented two ___ near the river.", ["studioes", "studioies", "studio’s"]],
  ["bookshelves", "bookshelf", "f", "The library has tall ___.", ["bookshelfs", "bookshelfes", "bookshelvs"]]
];
const RULE = { o: "add -es", f: "change f to v and add -es", ff: "add -s", music: "add -s", vowel: "add -s" };
const RWHY = { o: "It ends in a consonant + o, so add -es.", f: "It ends in f, so change the f to v and add -es.", ff: "It ends in ff, so just add -s.", music: "It is a music word ending in o, so just add -s.", vowel: "It ends in a vowel + o, so just add -s." };
const PLQ = w => `What is the plural of ${w}?`;
const RQ = "How is the plural of this word formed?";
const RULES4 = ["add -s", "add -es", "change f to v and add -es", "add -ies"];
const plurals = {
  id: "sp2", code: "Words 2", grade: "Grade 6", unit: "Plural nouns",
  title: "Plurals: -s, -es and f to v",
  tags: { spell: "Listen and spell", plural: "Forming the plural", rule: "Plural rules" },
  learn: {
    intro: "Words ending in o, f or fe follow special rules when they become plural.",
    slides: [
      { t: "Words ending in o", rules: ["Many words that end in a consonant + o add -es: echoes, heroes, potatoes, tomatoes, volcanoes.", "Words that end in a vowel + o just add -s: ratios, stereos, studios.", "Music words that end in o just add -s: solos, pianos, cellos."],
        table: { head: ["Rule", "Words"], rows: [["consonant + o → add -es", "echoes, heroes, potatoes, tomatoes, volcanoes"], ["vowel + o → add -s", "ratios, stereos, studios"], ["music words → add -s", "solos, pianos, cellos"]] } },
      { t: "Words ending in f", rules: ["Many words that end in f change the f to v and add -es: half → halves, leaf → leaves.", "Words that end in ff just add -s: cliff → cliffs, sheriff → sheriffs."],
        table: { head: ["Rule", "Words"], rows: [["f → v + es", "halves, leaves, scarves, calves, wolves, yourselves, bookshelves"], ["ff → add -s", "cliffs, sheriffs"]] } },
      { t: "Word list", rules: ["Say each singular and plural pair aloud, then spell the plural."],
        table: { head: ["Singular", "Plural", "Rule"], rows: W2.map(w => [w[1], w[0], RULE[w[2]]]) } }
    ]
  },
  qs: [
    ...W2.map((w, i) => sp(w[0], w[3], `${w[1]} → ${w[0]}. ${RWHY[w[2]]}`, "spell", i % 3 === 1 ? "hard" : "medium")),
    ...W2.map((w, i) => pk(PLQ(w[1]), null, [w[0], ...w[4]], 0, RWHY[w[2]], "plural", i % 4 === 0 ? "medium" : "easy")),
    ...["echo", "half", "piano", "cliff", "potato", "wolf", "studio", "sheriff", "volcano", "bookshelf"].map((s, i) => { const w = W2.find(x => x[1] === s); return pk(RQ, s, RULES4, RULES4.indexOf(RULE[w[2]]), `${s} → ${w[0]}. ${RWHY[w[2]]}`, "rule", i % 3 === 2 ? "hard" : "medium"); })
  ]
};

/* ---------- 3.1 Commonly confused words (teacher's dictation sentences) ---------- */
// [word, words it is confused with, meaning, dictation sentence, new practice sentence]
const W3 = [
  ["desert", ["dessert"], "a dry, sandy region", "Be careful of snakes and cacti when hiking in the ___.", "Camels can walk for days across the ___ near Siwa."],
  ["precede", ["proceed"], "to go before", "In the parade, the band will ___ the floats.", "A short speech will ___ the awards ceremony."],
  ["immigrate", ["emigrate"], "to come into a new country to live", "Some people from Latin America ___ to the United States.", "Many families ___ to Canada to find new jobs."],
  ["morale", ["moral"], "the spirit or confidence of a group", "Our team needs a victory to improve ___.", "The coach's kind words lifted the team's ___."],
  ["it's", ["its"], "short for it is", "I can't believe ___ after midnight!", "Hurry up, ___ time to leave for school!"],
  ["proceed", ["precede"], "to go forward or continue", "Please ___ slowly toward the exit doors.", "After the bell, please ___ to your classrooms."],
  ["dessert", ["desert"], "a sweet food eaten after a meal", "I made vanilla pudding for ___.", "We ate kunafa for ___ after the Eid dinner."],
  ["conscience", ["conscious"], "the inner sense of right and wrong", "Lily admitted to breaking the lamp in order to clear her ___.", "Nada's ___ told her to return the lost wallet."],
  ["there", ["their", "they're"], "in or at that place", "Put your muddy shoes over ___.", "Put the books over ___ on the shelf."],
  ["emigrate", ["immigrate"], "to leave your own country to live in another", "Some people ___ from the United States to another country.", "My uncle decided to ___ from Egypt to Australia."],
  ["conscious", ["conscience"], "awake and aware", "The person who fainted is now ___.", "After the fall, the player was still ___ and talking."],
  ["they're", ["their", "there"], "short for they are", "I like my teachers because ___ fair.", "The twins said ___ coming to the party."],
  ["to", ["two", "too"], "toward, or part of a verb (to go)", "Don't forget ___ brush your teeth.", "We walked ___ the market together."],
  ["their", ["there", "they're"], "belonging to them", "The fans celebrated ___ team's win.", "The students left ___ bags in the hall."],
  ["affect", ["effect"], "to influence or change (a verb)", "Will the rain ___ our travel plans?", "Lack of sleep can ___ how well you learn."],
  ["two", ["to", "too"], "the number 2", "May I have ___ slices of pizza?", "Malak bought ___ tickets for the show."],
  ["moral", ["morale"], "the lesson a story teaches", "A fable is a story that teaches a ___.", "The ___ of the fable is that slow and steady wins the race."],
  ["its", ["it's"], "belonging to it", "The dog chased ___ tail.", "The cat licked ___ paws after lunch."],
  ["effect", ["affect"], "a result (a noun)", "Within days, Tonya began to feel the positive ___ of her exercise program.", "The medicine had a good ___ on her cough."],
  ["too", ["to", "two"], "also, or more than enough", "That package is ___ heavy for me to carry.", "This tea is ___ hot to drink."]
];
const CW = "Choose the correct word to complete the sentence.";
const MW = m => `Which word means “${m}”?`;
const mw = (w, lv) => { const x = W3.find(y => y[0] === w); return pk(MW(x[2]), null, [w, ...x[1]], 0, `${w}: ${x[2]}. Do not confuse it with ${x[1].join(" or ")}.`, "meaning", lv); };
const confused = {
  id: "sp3", code: "3.1", grade: "Grade 6", unit: "Commonly confused words",
  title: "Commonly confused words",
  tags: { spell: "Listen and spell", choose: "Choose the right word", meaning: "Word meanings" },
  learn: {
    intro: "Some words sound alike or look alike but have different meanings and spellings. Use the meaning of the sentence to choose the right one.",
    slides: [
      { t: "Sound-alike words", rules: ["there (that place) · their (belonging to them) · they're (they are)", "to (toward) · two (the number 2) · too (also, or more than enough)", "it's (it is) · its (belonging to it)"],
        table: { head: ["Test", "Example"], rows: [["Can you say they are? Use they're.", "I like my teachers because they're fair."], ["Can you say it is? Use it's.", "I can't believe it's after midnight!"], ["Does it mean also or too much? Use too.", "That package is too heavy."]] } },
      { t: "Look-alike words", rules: ["desert (dry land) has one s; dessert (sweet food) has two, like a second helping.", "affect is usually a verb (to change); effect is usually a noun (a result).", "precede means go before (pre- = before); proceed means go forward.", "immigrate means come in (im- = in); emigrate means exit your country (e- = out).", "conscience is your sense of right and wrong; conscious means awake.", "moral is a lesson; morale is a group's spirit."] },
      { t: "Word list", rules: ["Say each word, learn its meaning, then cover it and spell it."],
        table: { head: ["Word", "Meaning", "Confused with"], rows: W3.map(w => [w[0], w[2], w[1].join(", ")]) } }
    ]
  },
  qs: [
    ...W3.map((w, i) => sp(w[0], w[3], `${w[0]}: ${w[2]}.`, "spell", i % 3 === 2 ? "hard" : "medium")),
    ...W3.map((w, i) => pk(CW, w[4], [w[0], ...w[1]], 0, `${w[0]} means ${w[2]}.`, "choose", w[1].length > 1 || i % 4 === 0 ? "medium" : "easy")),
    mw("desert", "easy"), mw("dessert", "easy"), mw("precede", "medium"), mw("proceed", "medium"), mw("immigrate", "hard"),
    mw("emigrate", "hard"), mw("conscience", "medium"), mw("conscious", "medium"), mw("affect", "hard"), mw("it's", "easy")
  ]
};

window.SPELLING = [prefixes, plurals, confused];
})();
