// Exam review: extra practice in the style of the school's online exam (appositives, TV vocabulary synonyms and antonyms,
// plural nouns, and reading an unseen passage for central idea, details and phrase meaning). Passages are original.
(function () {
const pk = (q, s, o, ex, tag, lv) => ({ t: "pick", q, s, o, a: 0, ex, tag, lv });
const mc = (q, o, ex, tag, lv) => ({ t: "mc", q, o, a: 0, ex, tag, lv });
const G = window.GRAMMAR || [], R = window.READSKILLS || [];

/* ---------- Appositives: the exam's most-missed skill ---------- */
const app = G.find(g => g.id === "g213");
if (app) {
  app.learn.slides.splice(2, 0, { t: "Appositive or noun? Don't mix them up", rules: [
    "The noun comes FIRST. It is usually a name: Lily, My brother, Bandit.",
    "The appositive comes AFTER the noun, between the commas. It explains who or what the noun is: my neighbor, a talented musician, my black cat.",
    "Test: cover the words between the commas. If the sentence still makes sense, those covered words are the appositive."],
    ex: ["Lily, [[my neighbor|appositive]], took her dog for a walk.", "My brother, [[a talented musician|appositive]], plays the piano beautifully."] });
  const AQ = "Identify the appositive in the sentence.";
  const ap = (s, o, ex, lv) => pk(AQ, s, o, ex, "find", lv);
  app.qs.push(
    ap("Lily, my neighbor, took her dog for a walk.", ["my neighbor", "Lily", "her dog for a walk", "took"], "My neighbor explains who Lily is. Lily is the noun, not the appositive.", "medium"),
    ap("My brother, a talented musician, plays the piano beautifully.", ["a talented musician", "My brother", "plays the piano", "beautifully"], "A talented musician explains who my brother is. My brother is the noun.", "medium"),
    ap("Mr. Adel, our math teacher, gave us a quiz.", ["our math teacher", "Mr. Adel", "gave us", "a quiz"], "Our math teacher explains who Mr. Adel is.", "easy"),
    ap("Cairo, the capital of Egypt, is a huge city.", ["the capital of Egypt", "Cairo", "is a huge city", "Egypt"], "The capital of Egypt explains what Cairo is.", "easy"),
    ap("Our cat, a fluffy Persian, sleeps all day.", ["a fluffy Persian", "Our cat", "sleeps all day", "all day"], "A fluffy Persian explains what our cat is.", "easy"),
    ap("Salma, the team captain, scored the winning goal.", ["the team captain", "Salma", "scored", "the winning goal"], "The team captain explains who Salma is.", "medium"),
    ap("We visited the Nile, the longest river in Africa.", ["the longest river in Africa", "the Nile", "We visited", "Africa"], "The words after the Nile explain what it is.", "medium"),
    ap("My best friend, Omar, lives next door.", ["Omar", "My best friend", "lives next door", "next door"], "Here the name comes second: Omar is the appositive that identifies my best friend.", "hard"),
    ap("The author, a former pilot, wrote about flying.", ["a former pilot", "The author", "wrote about flying", "flying"], "A former pilot explains who the author is.", "medium"),
    ap("Dr. Hany, a kind dentist, checked my teeth.", ["a kind dentist", "Dr. Hany", "checked my teeth", "my teeth"], "A kind dentist explains who Dr. Hany is.", "easy"),
    ap("I gave the book to Nour, my younger sister.", ["my younger sister", "Nour", "I gave the book", "the book"], "My younger sister explains who Nour is.", "medium"),
    ap("Our school, a big building near the park, has a new library.", ["a big building near the park", "Our school", "has a new library", "the park"], "The words between the commas explain what our school is.", "hard"),
    pk("Which noun does the appositive explain?", "Lily, my neighbor, took her dog for a walk.", ["Lily", "my neighbor", "dog", "walk"], "My neighbor is the appositive; it explains the noun Lily.", "noun", "medium"),
    pk("Which noun does the appositive explain?", "My brother, a talented musician, plays the piano beautifully.", ["brother", "musician", "piano", "talented"], "A talented musician is the appositive; it explains my brother.", "noun", "medium"),
    mc("In \"Lily, my neighbor, took her dog for a walk,\" why is Lily NOT the appositive?", ["Lily is the noun; the appositive is the words that explain her.", "Lily is a verb.", "Lily is at the end of the sentence.", "Lily has no commas."], "The appositive follows the noun and explains it; Lily is the noun being explained.", "noun", "hard"),
    mc("Which test helps you find an appositive?", ["Cover the words between the commas; the sentence still makes sense without them.", "Find the first word of the sentence.", "Find the verb.", "Find the last word of the sentence."], "An appositive adds extra information, so the sentence still works without it.", "find", "medium")
  );
}

/* ---------- Plural nouns from the exam ---------- */
const nouns = G.find(g => g.id === "n22");
if (nouns) {
  const PQ = "Choose the correct noun to complete the sentence.";
  nouns.qs.push(
    pk(PQ, "Children should be kind and connected to their ___.", ["families", "family's", "familys"], "Family ends in consonant + y, so change y to i and add -es: families.", "errors", "medium"),
    pk(PQ, "My brother does not like to attend birthday ___.", ["parties", "partes", "partyes"], "Party ends in consonant + y, so change y to i and add -es: parties.", "plural", "easy"),
    pk(PQ, "The ___ in our town have big gardens.", ["cities", "citys", "city's"], "City → cities: change y to i and add -es.", "plural", "easy"),
    pk(PQ, "We picked fresh ___ from the bush.", ["berries", "berrys", "berry's"], "Berry → berries: change y to i and add -es.", "plural", "easy"),
    pk(PQ, "The ___ played in the park after school.", ["boys", "boies", "boy's"], "Boy ends in vowel + y, so just add -s: boys.", "plural", "medium"),
    pk(PQ, "Three ___ were open on the computer screen.", ["stories", "storys", "story's"], "Story → stories: change y to i and add -es.", "errors", "medium"),
    pk(PQ, "The ___ toys were all over the floor.", ["babies'", "babys'", "babies"], "Babies' is the plural possessive: the toys belong to more than one baby.", "poss", "hard"),
    pk(PQ, "All the ___ lunches were ready.", ["families'", "family's", "familys'"], "More than one family owns the lunches, so use the plural possessive families'.", "poss", "hard")
  );
}

/* ---------- Proper nouns from the exam ---------- */
const hh = G.find(g => g.id === "hh1");
if (hh) hh.qs.push(
  mc("Which of the following is a proper noun?", ["New York", "doctor", "hospital"], "New York is the name of a particular city, so it is a proper noun.", "places", "easy"),
  mc("Which of the following is a proper noun?", ["Alexandria", "city", "beach"], "Alexandria names one particular city.", "places", "easy"),
  mc("Which of the following is a proper noun?", ["Dr. Samy", "dentist", "clinic"], "Dr. Samy is the name of a particular person.", "people", "easy")
);

/* ---------- The Boy Who Invented TV: synonyms, antonyms and exact meanings ---------- */
const tv = (window.LESSONS || []).find(l => l.id === "tv");
if (tv) {
  const V = (q, o, ex, lv) => [q, o, 0, ex, "", "vocab", lv];
  tv.mcq.push(
    V("The papers were scattered haphazardly across the desk. What does haphazardly mean?", ["without any order or plan", "neatly", "quickly", "carefully"], "Haphazardly means without order, randomly.", "Recall"),
    V("Which is an antonym of haphazardly?", ["neatly", "randomly", "messily", "carelessly"], "Haphazardly means without order, so its opposite is neatly.", "Understanding"),
    V("The magician's trick captivated the audience. What does captivated mean?", ["completely interested or amazed", "annoyed", "bored", "confused"], "Captivated means fascinated or strongly interested.", "Recall"),
    V("Which is an antonym of captivated?", ["bored", "fascinated", "amazed", "interested"], "If you are captivated you are fascinated; the opposite is bored.", "Understanding"),
    V("The colorful poster looked very appealing to the students. What does appealing mean?", ["interesting or pleasing", "scary", "broken", "unattractive"], "Appealing means attractive or pleasing.", "Recall"),
    V("Which is an antonym of appealing?", ["unattractive", "pleasing", "attractive", "lovely"], "Appealing means attractive, so its opposite is unattractive.", "Understanding"),
    V("The librarian loved how orderly the shelves looked. What is the antonym of orderly?", ["messy", "organized and neat", "old", "loud"], "Orderly means organized and neat. An antonym is the OPPOSITE, so the answer is messy.", "Understanding"),
    V("The librarian loved how orderly the shelves looked. What is the synonym of orderly?", ["organized and neat", "messy", "old", "loud"], "A synonym has the SAME meaning: orderly means organized and neat.", "Recall"),
    V("The celebrity was bombarded with questions by reporters. What is the synonym of bombarded?", ["hit or overwhelmed with many things at once", "followed quietly", "helped", "ignored"], "Bombarded means asked many questions again and again.", "Recall"),
    V("Which is an antonym of bombarded with questions?", ["left alone", "overwhelmed", "flooded", "attacked"], "If you are bombarded, people keep asking you things; the opposite is being left alone.", "Understanding"),
    V("When something makes you full of ideas and enthusiasm, it has ___ you.", ["stimulated", "dissected", "captivated", "bombarded"], "Stimulated means made you feel full of ideas and enthusiasm.", "Understanding"),
    V("When you do something exactly the way it should be done, you do it with ___.", ["precision", "stimulation", "crudeness", "haphazardness"], "Precision means doing something exactly and accurately.", "Understanding"),
    V("Which definition matches stimulated?", ["made you feel full of ideas and enthusiasm", "did something exactly the way it should be done", "carefully cut something up to examine it", "all the people who live together in a house"], "Stimulated = full of ideas and enthusiasm. Precision = done exactly right.", "Understanding"),
    V("Which definition matches precision?", ["doing something exactly the way it should be done", "making someone full of ideas and enthusiasm", "carefully cutting something up to examine it", "animals kept on a farm"], "Precision = done exactly right. Do not mix it up with stimulated.", "Understanding"),
    V("Which definition matches dissect?", ["to carefully cut something up to examine it scientifically", "to make someone full of ideas", "to do something exactly right", "to ask many questions"], "Dissect means to cut something up carefully to study it.", "Recall"),
    V("Which is a synonym of crude?", ["rough", "exact", "detailed", "polished"], "Crude means rough or not exact.", "Understanding"),
    V("Which is an antonym of crude?", ["detailed and exact", "rough", "simple", "unfinished"], "Crude means rough and not detailed, so the opposite is detailed and exact.", "Analysis"),
    V("Which is a synonym of revolutionary?", ["groundbreaking", "ordinary", "old-fashioned", "common"], "Revolutionary means causing a great change, like groundbreaking.", "Understanding"),
    V("Which is an antonym of revolutionary?", ["ordinary", "groundbreaking", "new", "amazing"], "Revolutionary means causing great change; the opposite is ordinary.", "Analysis"),
    V("Which is an antonym of precision?", ["carelessness", "accuracy", "exactness", "care"], "Precision means accuracy, so the opposite is carelessness.", "Analysis")
  );
}

/* ---------- Reading an unseen passage (original passages) ---------- */
const P1 = "Across many cities, empty lots are becoming community gardens, shared spaces where neighbors grow vegetables, fruit and flowers together. These gardens give families fresh, healthy food, especially in neighborhoods where shops sell little fresh produce. They also help the environment: plants clean the air, and flowers attract bees and butterflies. Best of all, gardens bring people together. Young and old work side by side, share skills and make friends. Starting a garden is not easy, though. It takes planning, teamwork and regular care, such as preparing soil and watering on a schedule. Still, community gardens show that a small piece of land can make a big difference.";
const P2 = "Many schools in Egypt now have recycling clubs. Students collect plastic bottles, paper and cans and sort them into bins. The clubs teach students that waste can become something useful: old paper becomes new notebooks, and plastic can be turned into benches. Recycling also keeps streets and the Nile cleaner. However, running a club takes effort. Members must remind classmates to use the right bins, and someone must arrange for the materials to be collected each week. When students work together, a recycling club can turn a mountain of trash into a lesson in caring for the planet.";
const P3 = "Libraries are not just quiet rooms full of books. Today, many libraries offer computers, reading clubs, homework help and even science workshops. For students who do not have books at home, the library opens a door to new worlds. Librarians help readers find the right book and teach them how to search for reliable information online. Because libraries are free, everyone can use them, whatever their background. A library card may be small, but it can unlock a lifetime of learning.";
const ci = (s, q, o, ex, tag, lv) => pk(q, s, o, ex, tag, lv);
R.push({
  id: "rc1", code: "Central idea", unit: "Reading strategies", grade: "Grade 6",
  title: "Unseen passages: central idea, details and phrases",
  tags: { central: "Central idea", detail: "Supporting details", challenge: "Problems and challenges", phrase: "Meaning of a phrase" },
  learn: {
    intro: "In the exam you read a short passage and answer questions about it. Read the whole passage first, then read each question and go back to the passage to find the answer.",
    rules: [
      ["Central idea", "What the WHOLE passage is mostly about. It is often in the first or last paragraph, and it covers every part of the passage.", "Community gardens provide food, help the environment and bring people together."],
      ["Supporting details", "Facts and examples that explain the central idea. The answer is written in the passage, so find the sentence that says it.", "Plants clean the air; flowers attract bees."],
      ["Challenges", "Look for signal words such as however, but, though and not easy. The problem comes right after them.", "Starting a garden is not easy, though. It takes planning and regular care."],
      ["Meaning of a phrase", "Do not read the words literally. Use the sentences around the phrase to work out what the writer means.", "make a big difference = cause a big positive change"]
    ],
    pairsTitle: "How to spot the wrong answers",
    pairsCols: ["Wrong answer type", "Why it is wrong"],
    pairs: [["Too small", "It is only one detail, not the whole passage."], ["Too big", "It says more than the passage says, like \"every\" or \"all\"."], ["Not in the text", "The passage never says it."], ["Opposite", "It says the opposite of the passage."]],
    tricky: [
      ["Central idea vs. detail", "A detail answers one small question. The central idea sums up all the paragraphs.", "\"Gardens attract bees\" is a detail, not the central idea."],
      ["Extreme words", "Answers with every, always, never or all are often wrong.", "\"Every neighborhood should replace its parks with gardens.\""],
      ["Back to the text", "Always check your answer against the passage before you choose.", ""]
    ],
    mistakes: ["Choosing a true detail as the central idea.", "Choosing an answer that sounds good but is not in the passage.", "Reading a phrase literally instead of using context."]
  },
  qs: [
    ci(P1, "What is the central idea of the passage?", ["Community gardens provide food, help the environment and bring people together.", "Community gardens are difficult to keep and need expensive tools.", "Growing vegetables is mainly an activity for children.", "Every neighborhood should replace its parks with gardens."], "This answer sums up all the parts of the passage.", "central", "medium"),
    ci(P1, "What is one challenge of starting a community garden?", ["It requires planning and regular care.", "It requires expensive machines.", "It needs no volunteers.", "It takes no time to look after."], "The passage says starting a garden takes planning, teamwork and regular care.", "challenge", "easy"),
    ci(P1, "What does the phrase \"make a big difference\" mean in the last sentence?", ["to cause a positive change", "to make something more expensive", "to create a bigger garden", "to make people disagree"], "The passage lists good results, so the phrase means causing a positive change.", "phrase", "medium"),
    ci(P1, "How do community gardens help the environment?", ["Plants clean the air and flowers attract bees and butterflies.", "They use a lot of water.", "They replace parks.", "They sell fresh produce in shops."], "The passage says plants clean the air and flowers attract helpful insects.", "detail", "easy"),
    ci(P1, "Which detail shows that gardens bring people together?", ["Young and old work side by side and make friends.", "Plants clean the air.", "Shops sell little fresh produce.", "Soil must be prepared."], "Working side by side and making friends shows people coming together.", "detail", "medium"),
    ci(P1, "Why are community gardens especially helpful in some neighborhoods?", ["Shops there sell little fresh produce.", "There are too many parks.", "People there dislike vegetables.", "The weather is always cold."], "The passage says gardens help where shops sell little fresh produce.", "detail", "medium"),
    ci(P1, "Which word signals that the writer is about to describe a problem?", ["though", "also", "best", "together"], "\"Starting a garden is not easy, though\" introduces the challenge.", "challenge", "hard"),
    ci(P2, "What is the central idea of the passage?", ["School recycling clubs turn waste into useful things and teach students to care for the planet.", "Plastic can be made into benches.", "Recycling clubs are too hard to run.", "Every student must join a recycling club."], "This answer covers the whole passage, not just one detail.", "central", "medium"),
    ci(P2, "What is one challenge of running a recycling club?", ["Members must remind classmates and arrange weekly collection.", "There is no trash to collect.", "Recycling costs nothing and needs no work.", "Students are not allowed to sort bins."], "The passage says members must remind classmates and arrange collection each week.", "challenge", "easy"),
    ci(P2, "According to the passage, what can old paper become?", ["new notebooks", "benches", "plastic bottles", "cans"], "The passage says old paper becomes new notebooks.", "detail", "easy"),
    ci(P2, "What does \"a mountain of trash\" mean?", ["a very large amount of trash", "a real mountain made of rocks", "a small pile of paper", "a trash bin on a hill"], "It is an exaggeration that means a huge amount of trash.", "phrase", "medium"),
    ci(P2, "How does recycling help the community?", ["It keeps streets and the Nile cleaner.", "It makes more trash.", "It closes schools.", "It stops students from working together."], "The passage says recycling keeps streets and the Nile cleaner.", "detail", "medium"),
    ci(P3, "What is the central idea of the passage?", ["Libraries offer free services that help everyone keep learning.", "Libraries are quiet rooms full of books.", "Librarians only stamp books.", "Every student must own a library card."], "The passage shows that libraries offer many free ways to learn.", "central", "medium"),
    ci(P3, "What does \"opens a door to new worlds\" mean?", ["helps readers discover new ideas and places", "unlocks the library building", "moves to another country", "builds a new door"], "Books let readers discover new ideas, so the phrase is not literal.", "phrase", "medium"),
    ci(P3, "Which detail supports the idea that libraries are for everyone?", ["Because libraries are free, everyone can use them.", "Libraries have computers.", "Librarians help find books.", "Some libraries hold science workshops."], "Being free means people of every background can use them.", "detail", "hard"),
    ci(P3, "What does \"unlock a lifetime of learning\" mean?", ["start you on learning that lasts your whole life", "open a locked book", "finish school early", "learn only once"], "The writer means a library card can lead to learning all your life.", "phrase", "hard")
  ]
});
window.READSKILLS = R;
})();
