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

window.SPELLING = [prefixes, plurals];
})();
