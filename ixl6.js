// IXL Grade 6 skills JJ.2, F.3, GG.8, W.1, V.3, TT.1: 50 original questions each, written in the style of the IXL skill named by `code`.
// The correct option is always listed first; options are shuffled when shown.
(function () {
const pk = (q, s, o, ex, tag, lv) => ({ t: "pick", q, s, o, a: 0, ex, tag, lv });
const mc = (q, o, ex, tag, lv) => ({ t: "mc", q, o, a: 0, ex, tag, lv });

/* ---------- JJ.2 Compound subjects and objects with "I" and "me" ---------- */
const CI = "Which pronoun correctly completes the sentence?";
const SC = "Which sentence is correct?";
const OR = "Which sentence puts the pronouns in the correct, polite order?";
const ci = (s, w, ex, tag, lv) => pk(CI, s, w === "I" ? ["I", "me"] : ["me", "I"], ex, tag, lv);
const SUBJ = "is part of the compound subject, so use I.";
const OBJ = "receives the action of the verb, so use me.";
const PREP = "comes after a preposition, so use me.";
const jj2 = {
  id: "jj2", code: "JJ.2", unit: "Pronouns", grade: "Grade 6",
  title: "Compound subjects and objects with \"I\" and \"me\"",
  tags: { subj: "Compound subjects: I", obj: "Compound objects: me", prep: "After prepositions: me", sentence: "Choose the correct sentence", order: "Polite order and the cover-up test" },
  learn: {
    intro: "Use I when you are part of the subject (who does the action). Use me when you are part of the object (who receives the action) or when you come after a preposition such as to, for, with or between.",
    rules: [
      ["I in a compound subject", "When you and another person do the action together, use I.", "Omar and I walked home. · My sister and I baked a cake."],
      ["me in a compound object", "When the action is done to you and another person, use me.", "The coach thanked Salma and me. · Mom drove Hana and me to the club."],
      ["me after a preposition", "After words like to, for, with, from and between, use me.", "This gift is from Rana and me. · between you and me"],
      ["Name the other person first", "It is polite to put yourself last.", "Karim and I (not I and Karim) · Nada and me (not me and Nada)"]
    ],
    pairsTitle: "I or me?",
    pairsCols: ["Sentence", "Correct pronoun"],
    pairs: [["Ali and ___ played chess.", "I"], ["The teacher chose Nour and ___.", "me"], ["Come with Sara and ___.", "me"], ["My cousins and ___ visited Luxor.", "I"], ["Grandma called Ahmed and ___.", "me"], ["The secret is between you and ___.", "me"]],
    tricky: [
      ["The cover-up test", "Cover the other person's name and read the sentence with only the pronoun. The one that sounds right is correct.", "Sara and (I/me) went home. → I went home. ✓"],
      ["between you and me", "Between is a preposition, so it is always followed by me, never I.", "Between you and me, the test was easy."],
      ["Long lists", "The rule is the same when there are several names before the pronoun.", "Yasmin, Omar and I swam. · The prize went to Kareem, Huda and me."]
    ],
    mistakes: [
      "Saying \"Me and Ahmed went\" when you mean \"Ahmed and I went\".",
      "Using I after a verb or preposition because it sounds more formal: write \"for Hoda and me\", not \"for Hoda and I\".",
      "Putting yourself first: say \"Karim and I\", not \"I and Karim\"."
    ]
  },
  qs: [
    ci("Omar and ___ walked to school together.", "I", "Omar and I " + SUBJ, "subj", "easy"),
    ci("My sister and ___ baked a cake for Eid.", "I", "My sister and I did the baking, so the pronoun " + SUBJ, "subj", "easy"),
    ci("Mr. Hassan and ___ carried the boxes.", "I", "Mr. Hassan and I did the carrying, so the pronoun " + SUBJ, "subj", "easy"),
    ci("Leila and ___ are on the same team.", "I", "Leila and I is the subject of are, so use I.", "subj", "easy"),
    ci("Yesterday, my cousins and ___ visited Luxor.", "I", "My cousins and I did the visiting, so the pronoun " + SUBJ, "subj", "easy"),
    ci("Dad and ___ will paint the fence on Saturday.", "I", "Dad and I will do the painting, so the pronoun " + SUBJ, "subj", "medium"),
    ci("Neither Karim nor ___ remembered the password.", "I", "Neither Karim nor I is the subject of remembered, so use I.", "subj", "hard"),
    ci("Both Mona and ___ wanted the window seat.", "I", "Both Mona and I did the wanting, so the pronoun " + SUBJ, "subj", "medium"),
    ci("After lunch, Youssef and ___ played chess.", "I", "Youssef and I did the playing, so the pronoun " + SUBJ, "subj", "medium"),
    ci("My friends and ___ have read every book in the series.", "I", "My friends and I is the subject of have read, so use I.", "subj", "medium"),
    ci("The coach gave Salma and ___ new jerseys.", "me", "Salma and me " + OBJ, "obj", "easy"),
    ci("Grandma called Ahmed and ___ into the kitchen.", "me", "Ahmed and me " + OBJ, "obj", "easy"),
    ci("The teacher chose Nour and ___ to lead the trip.", "me", "Nour and me " + OBJ, "obj", "easy"),
    ci("The loud thunder scared my brother and ___.", "me", "My brother and me " + OBJ, "obj", "easy"),
    ci("Mom drove Hana and ___ to the club.", "me", "Hana and me " + OBJ, "obj", "easy"),
    ci("The guide showed the twins and ___ the old temple.", "me", "The twins and me " + OBJ, "obj", "medium"),
    ci("Our neighbor thanked Sami and ___ for the help.", "me", "Sami and me " + OBJ, "obj", "medium"),
    ci("Will you help Malak and ___ with the poster?", "me", "Malak and me " + OBJ, "obj", "medium"),
    ci("The principal invited our parents and ___ to the show.", "me", "Our parents and me " + OBJ, "obj", "medium"),
    ci("The puppy followed Ali and ___ all the way home.", "me", "Ali and me " + OBJ, "obj", "easy"),
    ci("This gift is from Rana and ___.", "me", "Rana and me " + PREP, "prep", "easy"),
    ci("Please sit between Adam and ___.", "me", "Adam and me " + PREP, "prep", "medium"),
    ci("The secret stays between you and ___.", "me", "Between is a preposition, so it is followed by me.", "prep", "medium"),
    ci("Aunt Dina made sandwiches for Tarek and ___.", "me", "Tarek and me " + PREP, "prep", "easy"),
    ci("The ball rolled toward Laila and ___.", "me", "Laila and me " + PREP, "prep", "easy"),
    ci("The postcard was addressed to Grandpa and ___.", "me", "Grandpa and me " + PREP, "prep", "medium"),
    ci("Everyone except Farida and ___ finished early.", "me", "Except is a preposition, so Farida and me is correct.", "prep", "hard"),
    ci("Come to the museum with Sara and ___.", "me", "Sara and me " + PREP, "prep", "easy"),
    mc(SC, ["Mariam and I went to the market.", "Mariam and me went to the market.", "Me and Mariam went to the market."], "Mariam and I is the subject, so it needs I.", "sentence", "easy"),
    mc(SC, ["The teacher praised Ziad and me.", "The teacher praised Ziad and I.", "The teacher praised I and Ziad."], "Ziad and me receives the praise, so it needs me.", "sentence", "easy"),
    mc(SC, ["Dad bought tickets for Hoda and me.", "Dad bought tickets for Hoda and I.", "Dad bought tickets for I and Hoda."], "Hoda and me comes after the preposition for, so it needs me.", "sentence", "medium"),
    mc(SC, ["My uncle and I fished on the Nile.", "Me and my uncle fished on the Nile.", "My uncle and me fished on the Nile."], "My uncle and I did the fishing, so the subject needs I.", "sentence", "medium"),
    mc(SC, ["Between you and me, the test was easy.", "Between you and I, the test was easy.", "Between I and you, the test was easy."], "Between is a preposition, so it is always followed by me.", "sentence", "hard"),
    mc(SC, ["Hassan and I were chosen for the team.", "Hassan and me were chosen for the team.", "Me and Hassan was chosen for the team."], "Hassan and I is the subject of were chosen, so it needs I.", "sentence", "medium"),
    mc(SC, ["The story was written by Amira and me.", "The story was written by Amira and I.", "The story was written by I and Amira."], "Amira and me comes after the preposition by, so it needs me.", "sentence", "hard"),
    mc(SC, ["Can you take Reem and me to the park?", "Can you take Reem and I to the park?", "Can you take I and Reem to the park?"], "Reem and me receives the action of take, so it needs me.", "sentence", "medium"),
    mc(OR, ["My friend and I won the race.", "I and my friend won the race."], "It is polite to name the other person first and yourself last.", "order", "easy"),
    mc(OR, ["Please call Nada and me later.", "Please call me and Nada later."], "Name the other person first: Nada and me.", "order", "medium"),
    mc(OR, ["Karim and I cleaned the classroom.", "I and Karim cleaned the classroom."], "Name the other person first: Karim and I.", "order", "easy"),
    mc(OR, ["The letter was for my parents and me.", "The letter was for me and my parents."], "Name the other people first: my parents and me.", "order", "medium"),
    mc("To check \"Sara and ___ went home,\" cover \"Sara and.\" Which sentence sounds right?", ["I went home.", "Me went home."], "I went home sounds right, so the full sentence is Sara and I went home.", "order", "easy"),
    mc("To check \"The coach helped Ali and ___,\" cover \"Ali and.\" Which sentence sounds right?", ["The coach helped me.", "The coach helped I."], "The coach helped me sounds right, so the full sentence uses me.", "order", "easy"),
    mc("Why is \"Omar and me are friends\" incorrect?", ["Omar and me is the subject, so it needs I.", "Me should come first.", "Omar should not be capitalized.", "The verb should be is."], "The subject of a sentence takes I: Omar and I are friends.", "sentence", "medium"),
    mc("Why is \"Mom hugged Lina and I\" incorrect?", ["Lina and I receives the action, so it needs me.", "I should come first.", "Hugged should be hugs.", "Lina should not be capitalized."], "The object of a verb takes me: Mom hugged Lina and me.", "sentence", "medium"),
    mc("What is the compound object in \"The bus took the teachers and me to Aswan\"?", ["the teachers and me", "the bus", "took", "Aswan"], "The teachers and me receives the action of took, so it is the compound object.", "obj", "hard"),
    ci("Last summer, Yasmin, Omar and ___ swam in the Red Sea.", "I", "Yasmin, Omar and I did the swimming, so the pronoun " + SUBJ, "subj", "hard"),
    ci("The judges gave first prize to Kareem, Huda and ___.", "me", "Kareem, Huda and me " + PREP, "prep", "hard"),
    ci("When the bell rang, the other students and ___ lined up quickly.", "I", "The other students and I did the lining up, so the pronoun " + SUBJ, "subj", "hard"),
    ci("Our team captain asked Aya and ___ to collect the cones.", "me", "Aya and me " + OBJ, "obj", "hard"),
    mc(SC, ["Neither my sister nor I like spicy food.", "Neither my sister nor me like spicy food.", "Neither me nor my sister like spicy food."], "My sister and I are the subject, so use I and name your sister first.", "sentence", "hard")
  ]
};

/* ---------- F.3 Interpret figures of speech ---------- */
const FM = "What does the figure of speech in bold mean?";
const fm = (s, o, ex, tag, lv) => pk(FM, s, o, ex, tag, lv);
const f3 = {
  id: "f3", code: "F.3", unit: "Literary devices", grade: "Grade 6",
  title: "Interpret figures of speech",
  tags: { simile: "Similes", metaphor: "Metaphors", idiom: "Idioms", hyperbole: "Hyperbole", person: "Personification" },
  learn: {
    intro: "A figure of speech uses words in a way that is not meant literally. To interpret one, ask: what is the writer really trying to say?",
    rules: [
      ["Simile", "Compares two different things using like or as.", "as busy as a bee · ran like the wind"],
      ["Metaphor", "Compares two things by saying one thing is another.", "The test was a breeze. · Our classroom is a zoo."],
      ["Idiom", "A saying whose meaning is different from the meaning of its words.", "under the weather = sick · spill the beans = tell a secret"],
      ["Hyperbole", "A huge exaggeration used for effect.", "My bag weighs a ton. · I could eat a horse."],
      ["Personification", "Gives human actions or feelings to something that is not human.", "The wind whispered. · My alarm clock screamed."]
    ],
    pairsTitle: "What it says and what it means",
    pairsCols: ["Figure of speech", "Meaning"],
    pairs: [["as quiet as mice", "very quiet"], ["a walking dictionary", "knows many words"], ["a piece of cake", "very easy"], ["hit the books", "study hard"], ["a mile long", "very long"], ["the sun smiled down", "the sun shone warmly"]],
    tricky: [
      ["Not literal", "Never choose the answer that takes the words exactly as written. The backpack does not really weigh a ton.", "My backpack weighs a ton. → It is very heavy."],
      ["Use the sentence", "Read the whole sentence for clues about the feeling or situation.", "When Dad saw the broken window, he hit the roof. → He was very angry."],
      ["Simile or metaphor?", "If you see like or as, it is a simile. If one thing simply is another, it is a metaphor.", "as soft as silk (simile) · Grandpa's heart is pure gold (metaphor)"]
    ],
    mistakes: [
      "Picking the literal meaning instead of the intended meaning.",
      "Ignoring the rest of the sentence, which usually gives the clue.",
      "Thinking hyperbole is a lie: it is an exaggeration to make a point."
    ]
  },
  qs: [
    fm("Hamza's room was **as neat as a pin**.", ["very tidy", "very small", "full of sharp things", "very messy"], "A pin is small and neat, so the room was very tidy.", "simile", "easy"),
    fm("The baby's skin was **as soft as silk**.", ["very soft", "shiny and wet", "a little rough", "made of cloth"], "Silk is very soft, so the skin was very soft.", "simile", "easy"),
    fm("Karim **ran like the wind** to tell his mother the news.", ["ran very fast", "ran in circles", "ran on a windy day", "ran slowly"], "The wind moves fast, so Karim ran very fast.", "simile", "easy"),
    fm("The old fisherman was **as stubborn as a mule**.", ["unwilling to change his mind", "very strong", "fond of animals", "very hardworking"], "Mules are known for refusing to move, so he would not change his mind.", "simile", "easy"),
    fm("During the exam, the students were **as quiet as mice**.", ["very quiet", "very scared", "very small", "very hungry"], "Mice are very quiet, so the students made almost no noise.", "simile", "easy"),
    fm("Her smile was **like sunshine** on a cloudy day.", ["made people feel warm and happy", "was bright yellow", "hurt people's eyes", "appeared only in summer"], "Sunshine on a cloudy day cheers people up, and so did her smile.", "simile", "medium"),
    fm("The desert road was **as straight as an arrow**.", ["perfectly straight", "very dangerous", "used for hunting", "very short"], "An arrow is perfectly straight, so the road had no bends.", "simile", "medium"),
    fm("Our classroom is **a zoo** when the teacher steps out.", ["very noisy and wild", "full of animals", "a fun place to visit", "very clean"], "A zoo is loud and busy, so the class becomes noisy and wild.", "metaphor", "easy"),
    fm("Mona is **a walking dictionary**.", ["knows the meanings of many words", "walks a lot", "carries a heavy book", "talks too much"], "A dictionary holds many word meanings, so Mona knows many words.", "metaphor", "easy"),
    fm("The science test was **a breeze**.", ["very easy", "very windy", "short but difficult", "taken outside"], "A breeze is light and gentle, so the test was easy.", "metaphor", "easy"),
    fm("Grandpa's heart is **pure gold**.", ["he is very kind and good", "he is very rich", "he is very sick", "he likes jewelry"], "Gold is precious, so his heart is precious and kind.", "metaphor", "easy"),
    fm("At night, Cairo was **a sea of lights**.", ["had a huge number of lights", "was flooded with water", "was near the beach", "was very dark"], "A sea is huge, so there were lights everywhere.", "metaphor", "medium"),
    fm("Time is **a thief** when you play video games.", ["time seems to disappear quickly", "games steal your money", "someone takes your games", "playing games is a crime"], "A thief takes things without you noticing, like time passing quickly.", "metaphor", "medium"),
    fm("On her first day, the new student was **a fish out of water**.", ["felt uncomfortable in a strange place", "was a good swimmer", "was very thirsty", "was not hungry"], "A fish out of water is in the wrong place, so she felt uncomfortable.", "idiom", "medium"),
    fm("Don't worry about the spilled juice. **It's no use crying over spilled milk.**", ["don't be upset about something you can't change", "clean up milk quickly", "milk is better than juice", "crying helps you feel better"], "The saying means it is pointless to be upset about what is already done.", "idiom", "medium"),
    fm("Ali **let the cat out of the bag** about the surprise party.", ["told a secret by mistake", "let a pet go free", "ruined the cake", "arrived late"], "Letting the cat out of the bag means revealing a secret.", "idiom", "easy"),
    fm("I have to **hit the books** tonight because of the test.", ["study hard", "throw my books", "read for fun", "return library books"], "Hit the books means to study hard.", "idiom", "easy"),
    fm("When Dad saw the broken window, he **hit the roof**.", ["became very angry", "climbed onto the roof", "fixed the window", "laughed loudly"], "Hit the roof means to become very angry suddenly.", "idiom", "medium"),
    fm("Salma was **under the weather**, so she stayed home.", ["feeling sick", "caught in the rain", "playing outside", "sad about the news"], "Under the weather means feeling ill.", "idiom", "easy"),
    fm("The math problem was **a piece of cake** for Yasser.", ["very easy", "a dessert", "very confusing", "part of a bigger problem"], "A piece of cake means something very easy.", "idiom", "easy"),
    fm("Hana decided to **bite the bullet** and tell her teacher the truth.", ["do something difficult bravely", "eat her lunch quickly", "avoid the problem", "tell a lie"], "Bite the bullet means to face a hard or unpleasant task with courage.", "idiom", "hard"),
    fm("We **missed the boat** on the cheap tickets; they were sold out.", ["missed a chance", "arrived late at the port", "did not like boats", "bought the wrong ticket"], "Missing the boat means losing a chance by being too late.", "idiom", "medium"),
    fm("My brother is always **pulling my leg**.", ["joking or teasing", "hurting me", "asking for help", "walking with me"], "Pulling someone's leg means teasing them.", "idiom", "medium"),
    fm("Tarek **spilled the beans** about the plan.", ["told the secret", "dropped his food", "ruined the plan on purpose", "cooked dinner"], "Spill the beans means to tell a secret.", "idiom", "easy"),
    fm("My backpack **weighs a ton**!", ["is very heavy", "weighs exactly 1,000 kilograms", "is full of money", "is broken"], "This is an exaggeration that means the backpack is very heavy.", "hyperbole", "easy"),
    fm("I've told you **a million times** to close the door.", ["many times", "exactly one million times", "never", "only once"], "A million times is an exaggeration for many times.", "hyperbole", "easy"),
    fm("I'm so hungry **I could eat a horse**.", ["very hungry", "fond of horses", "already full", "not hungry at all"], "Eating a horse is impossible, so it means very hungry.", "hyperbole", "easy"),
    fm("The line at the bakery was **a mile long**.", ["very long", "exactly one mile", "very short", "moving quickly"], "A mile-long line is an exaggeration for a very long line.", "hyperbole", "easy"),
    fm("Waiting for Eid felt like **forever**.", ["felt very long", "never ended", "was a lot of fun", "came quickly"], "Forever is an exaggeration for a very long wait.", "hyperbole", "medium"),
    fm("Laila's laugh was **so loud they heard it in Aswan**.", ["very loud", "she was in Aswan", "people in Aswan laughed too", "very quiet"], "It is an exaggeration that means the laugh was very loud.", "hyperbole", "medium"),
    fm("Dad's new suitcase is **as big as a house**.", ["very large", "a building", "full of rooms", "very small"], "No suitcase is that big, so it is an exaggeration for very large.", "hyperbole", "medium"),
    fm("The wind **whispered** through the palm trees.", ["blew softly with a quiet sound", "spoke real words", "stopped blowing", "blew very hard"], "Whispering is soft, so the wind made a soft, quiet sound.", "person", "easy"),
    fm("The old car **coughed and groaned** up the hill.", ["made rough noises as it struggled", "was sick", "was crying", "went very fast"], "The car made struggling noises like a person coughing and groaning.", "person", "medium"),
    fm("The sun **smiled down** on our picnic.", ["shone warmly", "had a face", "was setting", "was hidden by clouds"], "A smile is warm and friendly, so the sun shone warmly.", "person", "easy"),
    fm("My alarm clock **screamed** at six o'clock.", ["rang loudly", "broke", "stayed silent", "fell off the table"], "Screaming is loud, so the alarm rang loudly.", "person", "easy"),
    fm("The flowers **danced** in the breeze.", ["moved gently back and forth", "grew quickly", "were picked", "were held by dancers"], "Dancing is moving, so the flowers swayed in the wind.", "person", "easy"),
    fm("The stars **winked** at us from the night sky.", ["twinkled", "closed their eyes", "fell to Earth", "hid behind clouds"], "A wink is a quick blink, like the twinkling of a star.", "person", "medium"),
    fm("Opportunity **knocked** on Samir's door when the coach saw him play.", ["a good chance came to him", "someone visited his house", "his door broke", "he missed a chance"], "Opportunity knocking means a good chance arrived.", "person", "hard"),
    fm("The pyramids **have watched over** the desert for thousands of years.", ["have stood there for a very long time", "are guards", "have eyes", "were built recently"], "The pyramids are given a human action to show they have stood there for ages.", "person", "hard"),
    fm("The thunder **grumbled** in the distance.", ["made a low, rumbling sound", "complained about the rain", "was very close", "was silent"], "Grumbling is a low, unhappy sound, like distant thunder.", "person", "medium"),
    fm("Ziad was **as busy as a bee** before the school fair.", ["very busy", "fond of insects", "stinging people", "making honey"], "Bees work all day, so Ziad was very busy.", "simile", "easy"),
    fm("The ice on the pond was **as thin as paper**.", ["very thin", "white", "made of paper", "very thick"], "Paper is very thin, so the ice was very thin.", "simile", "medium"),
    fm("Grandma says **life is a roller coaster**.", ["life has many ups and downs", "life is always fun", "life is very fast", "life is always scary"], "A roller coaster goes up and down, like the good and bad times in life.", "metaphor", "hard"),
    fm("In July, our classroom was **an oven**.", ["very hot", "used for cooking", "very dark", "very small"], "An oven is hot, so the classroom was very hot.", "metaphor", "medium"),
    fm("The villain in the story **has a heart of stone**.", ["is cold and unfeeling", "is very strong", "is very sick", "is brave"], "Stone is hard and cold, so he shows no kindness.", "metaphor", "hard"),
    fm("Mariam **has a sweet tooth**.", ["loves sweet food", "has a cavity", "is very kind", "brushes her teeth often"], "Having a sweet tooth means loving sweets.", "idiom", "medium"),
    fm("Mom always says, \"**Don't judge a book by its cover.**\"", ["don't judge someone by how they look", "always read the cover", "books are not worth reading", "buy books with nice covers"], "The saying means you should not judge things only by their appearance.", "idiom", "hard"),
    fm("Omar **was on cloud nine** after winning the match.", ["was extremely happy", "was on a plane", "was confused", "was sleepy"], "On cloud nine means extremely happy.", "idiom", "medium"),
    fm("I **nearly died laughing** at the school play.", ["laughed very hard", "was badly hurt", "was bored", "cried"], "This exaggeration means the play was very funny.", "hyperbole", "hard"),
    fm("Before the race, my heart **was a drum**.", ["was beating fast and hard", "was making music", "had stopped", "was calm"], "A drum beats loudly, so the heart was pounding.", "metaphor", "hard")
  ]
};

/* ---------- GG.8 Identify dependent and independent clauses ---------- */
const DI = "Is the bold group of words a dependent clause or an independent clause?";
const di = (s, d, ex, tag, lv) => pk(DI, s, d ? ["dependent clause", "independent clause"] : ["independent clause", "dependent clause"], ex, tag, lv);
const DEP = "cannot stand alone as a sentence, so it is a dependent clause.";
const IND = "has a subject and a verb and can stand alone, so it is an independent clause.";
const WD = "Which group of words is a dependent clause?";
const WI = "Which group of words is an independent clause?";
const gg8 = {
  id: "gg8", code: "GG.8", unit: "Sentences and clauses", grade: "Grade 6",
  title: "Identify dependent and independent clauses",
  tags: { dep: "Dependent clauses", indep: "Independent clauses", relative: "Clauses with who, which and that", choose: "Choose the clause", rule: "Clause rules" },
  learn: {
    intro: "A clause is a group of words with a subject and a verb. An independent clause can stand alone as a sentence. A dependent clause cannot stand alone because it does not express a complete thought.",
    rules: [
      ["Independent clause", "Has a subject and a verb and expresses a complete thought.", "The students rushed outside. · Omar jumped in."],
      ["Dependent clause", "Has a subject and a verb but leaves you waiting for more. It often starts with a subordinating conjunction.", "when the bell rang · because it was raining · although the water was cold"],
      ["Relative clause", "A dependent clause that starts with who, whom, whose, which or that and describes a noun.", "the boy who won the race · the book that I borrowed"]
    ],
    pairsTitle: "Words that often begin a dependent clause",
    pairsCols: ["Word", "Example"],
    pairs: [["because", "because it was raining"], ["when", "when the bell rang"], ["if", "if you finish early"], ["although", "although he was tired"], ["until", "until the bus arrives"], ["unless", "unless it stops raining"], ["who", "who lives next door"], ["that", "that we ordered"]],
    tricky: [
      ["Read it alone", "Say the clause by itself. If it sounds unfinished, it is dependent.", "Because we were late. (unfinished → dependent)"],
      ["Position does not matter", "A dependent clause can come at the start or end of a sentence.", "When it rained, we stayed in. · We stayed in when it rained."],
      ["Two independent clauses", "Clauses joined by and, but or so can both be independent.", "Laila practiced, and her brother read."]
    ],
    mistakes: [
      "Thinking a short clause must be independent: \"if we leave now\" is short but dependent.",
      "Writing a dependent clause alone as if it were a full sentence.",
      "Forgetting that a clause needs both a subject and a verb."
    ]
  },
  qs: [
    di("**When the bell rang**, the students rushed outside.", 1, "When the bell rang " + DEP, "dep", "easy"),
    di("We stayed inside **because it was raining**.", 1, "Because it was raining " + DEP, "dep", "easy"),
    di("**If you finish early**, you can read a book.", 1, "If you finish early " + DEP, "dep", "easy"),
    di("Salma smiled **after she heard the news**.", 1, "After she heard the news " + DEP, "dep", "easy"),
    di("**Although the water was cold**, Omar jumped in.", 1, "Although the water was cold " + DEP, "dep", "easy"),
    di("I will wait here **until the bus arrives**.", 1, "Until the bus arrives " + DEP, "dep", "easy"),
    di("**Since Karim missed the train**, he took a taxi.", 1, "Since Karim missed the train " + DEP, "dep", "medium"),
    di("The crowd cheered **as the team entered the stadium**.", 1, "As the team entered the stadium " + DEP, "dep", "medium"),
    di("**Before we visit the Egyptian Museum**, we will eat lunch.", 1, "Before we visit the Egyptian Museum " + DEP, "dep", "medium"),
    di("**Unless it stops raining**, the match will be canceled.", 1, "Unless it stops raining " + DEP, "dep", "hard"),
    di("When the bell rang, **the students rushed outside**.", 0, "The students rushed outside " + IND, "indep", "easy"),
    di("**We stayed inside** because it was raining.", 0, "We stayed inside " + IND, "indep", "easy"),
    di("If you finish early, **you can read a book**.", 0, "You can read a book " + IND, "indep", "easy"),
    di("**Hana fed the cat** before she left for school.", 0, "Hana fed the cat " + IND, "indep", "easy"),
    di("Although the water was cold, **Omar jumped in**.", 0, "Omar jumped in " + IND, "indep", "easy"),
    di("**The museum closes at five** unless there is a special event.", 0, "The museum closes at five " + IND, "indep", "medium"),
    di("Since it was Friday, **the market was crowded**.", 0, "The market was crowded " + IND, "indep", "medium"),
    di("**My grandmother tells stories** whenever we visit her.", 0, "My grandmother tells stories " + IND, "indep", "medium"),
    di("**Laila practiced the piano**, and her brother did his homework.", 0, "Laila practiced the piano " + IND, "indep", "hard"),
    di("Ahmed wanted to play, but **his mother said no**.", 0, "His mother said no " + IND, "indep", "hard"),
    di("The boy **who won the race** is my cousin.", 1, "Who won the race describes the boy and " + DEP, "relative", "medium"),
    di("The book **that I borrowed** was about ancient Egypt.", 1, "That I borrowed describes the book and " + DEP, "relative", "medium"),
    di("Aswan, **which is in southern Egypt**, is famous for its dam.", 1, "Which is in southern Egypt describes Aswan and " + DEP, "relative", "medium"),
    di("The teacher **whose class won** gave a short speech.", 1, "Whose class won describes the teacher and " + DEP, "relative", "hard"),
    di("I know a man **who builds boats on the Nile**.", 1, "Who builds boats on the Nile describes the man and " + DEP, "relative", "medium"),
    di("The pizza **that we ordered** arrived late.", 1, "That we ordered describes the pizza and " + DEP, "relative", "easy"),
    mc(WD, ["because the bus was late", "the bus was late", "we missed the bus", "the bus arrived"], "Because the bus was late leaves the thought unfinished, so it is dependent.", "choose", "easy"),
    mc(WD, ["when Mona opened the door", "Mona opened the door", "the door was open", "Mona smiled"], "When Mona opened the door leaves the thought unfinished, so it is dependent.", "choose", "easy"),
    mc(WD, ["if we leave now", "we leave now", "we are leaving", "they left early"], "If we leave now leaves the thought unfinished, so it is dependent.", "choose", "medium"),
    mc(WD, ["although he was tired", "he was tired", "he went to bed", "he slept well"], "Although he was tired leaves the thought unfinished, so it is dependent.", "choose", "medium"),
    mc(WD, ["who lives next door", "she lives next door", "my friend lives next door", "the family moved next door"], "Who lives next door describes a person and cannot stand alone.", "choose", "medium"),
    mc(WI, ["the sun set over the Nile", "as the sun set over the Nile", "when the sun set", "because the sun set"], "The sun set over the Nile is a complete thought, so it is independent.", "choose", "easy"),
    mc(WI, ["Farida finished her project", "after Farida finished her project", "since Farida finished", "while Farida finished her project"], "Farida finished her project is a complete thought, so it is independent.", "choose", "easy"),
    mc(WI, ["the students cheered loudly", "until the students cheered", "whenever the students cheered", "because the students cheered loudly"], "The students cheered loudly is a complete thought, so it is independent.", "choose", "medium"),
    mc(WI, ["we planted tomatoes", "so that we could plant tomatoes", "where we planted tomatoes", "unless we planted tomatoes"], "We planted tomatoes is a complete thought, so it is independent.", "choose", "medium"),
    mc("What makes a clause independent?", ["It has a subject and a verb and expresses a complete thought.", "It begins with because or when.", "It has no verb.", "It is always at the end of a sentence."], "An independent clause can stand alone because its thought is complete.", "rule", "easy"),
    mc("What makes a clause dependent?", ["It has a subject and a verb but cannot stand alone as a sentence.", "It has no subject.", "It is always the shortest part of the sentence.", "It always comes first."], "A dependent clause has a subject and verb but needs another clause to finish its thought.", "rule", "easy"),
    mc("Which word often begins a dependent clause?", ["because", "and", "the", "quickly"], "Because is a subordinating conjunction, so it begins dependent clauses.", "rule", "easy"),
    mc("Which word often begins a dependent clause?", ["unless", "but", "or", "very"], "Unless is a subordinating conjunction, so it begins dependent clauses.", "rule", "medium"),
    mc("How can you turn the independent clause \"the rain stopped\" into a dependent clause?", ["Add when to the beginning: when the rain stopped", "Add a period: The rain stopped.", "Add and to the beginning: and the rain stopped", "Remove the verb: the rain"], "Adding a subordinating conjunction such as when makes the clause dependent.", "rule", "hard"),
    mc("\"Because we were late.\" Why is this not a complete sentence?", ["It is a dependent clause and cannot stand alone.", "It has no verb.", "It has no subject.", "It is too short."], "It has a subject and verb, but because leaves the thought unfinished.", "rule", "medium"),
    mc("Which sentence contains a dependent clause?", ["We went home when the show ended.", "We went home.", "The show ended, and we went home.", "The show ended early."], "When the show ended is a dependent clause.", "rule", "medium"),
    mc("Which sentence contains a dependent clause?", ["The cake that Mom made was delicious.", "Mom made a cake.", "Mom made a cake, and it was delicious.", "The cake was delicious."], "That Mom made is a relative clause, which is dependent.", "rule", "hard"),
    mc("Which sentence has only independent clauses?", ["Youssef read, and Malak drew.", "Youssef read while Malak drew.", "When Youssef read, Malak drew.", "Youssef read because Malak drew."], "Both Youssef read and Malak drew can stand alone; and joins two independent clauses.", "rule", "hard"),
    di("**Whenever it snows in the mountains of Sinai**, some roads close.", 1, "Whenever it snows in the mountains of Sinai " + DEP, "dep", "medium"),
    di("The kite flew high **while the children ran across the beach**.", 1, "While the children ran across the beach " + DEP, "dep", "medium"),
    di("Even though Sami studied hard, **he felt nervous**.", 0, "He felt nervous " + IND, "indep", "medium"),
    di("**The plane landed safely** although the storm was strong.", 0, "The plane landed safely " + IND, "indep", "easy"),
    di("Mai will call you **as soon as she gets home**.", 1, "As soon as she gets home " + DEP, "dep", "hard"),
    di("**So that everyone could see**, the teacher stood on a chair.", 1, "So that everyone could see " + DEP, "dep", "hard")
  ]
};

/* ---------- W.1 Use Greek and Latin roots as clues to the meanings of words ---------- */
const rt = (root, lang, means, word, o, ex, lv) => pk(`What does the word ${word} mean?`, `The ${lang} root **${root}** means "${means}."`, o, ex, lang === "Greek" ? "greek" : "latin", lv);
const WR = m => `Which word has a root that means "${m}"?`;
const CX = "Use the root to choose the meaning of the bold word.";
const w1 = {
  id: "w1", code: "W.1", unit: "Vocabulary", grade: "Grade 6",
  title: "Use Greek and Latin roots as clues to the meanings of words",
  tags: { greek: "Greek roots", latin: "Latin roots", which: "Find the word with the root", context: "Roots in sentences" },
  learn: {
    intro: "Many English words are built from Greek and Latin roots. If you know what the root means, you can often work out the meaning of a word you have never seen.",
    rules: [
      ["Greek roots", "Often found in science and technology words.", "bio (life), geo (earth), tele (far), micro (small), graph (write), phon (sound), therm (heat), chron (time)"],
      ["Latin roots", "Found in many everyday words.", "port (carry), dict (say), spect (look), rupt (break), aud (hear), vis (see), struct (build), ject (throw)"],
      ["Root + other parts", "Find the root, then look at the prefix or suffix to finish the meaning.", "port (carry) + -able (can be) = portable: can be carried"]
    ],
    pairsTitle: "Roots and their meanings",
    pairsCols: ["Root", "Meaning and example"],
    pairs: [["bio (Greek)", "life: biology"], ["tele (Greek)", "far: telescope"], ["graph (Greek)", "write: autograph"], ["therm (Greek)", "heat: thermometer"], ["port (Latin)", "carry: portable"], ["aud (Latin)", "hear: audience"], ["spect (Latin)", "look: spectator"], ["rupt (Latin)", "break: erupt"]],
    tricky: [
      ["Two roots in one word", "Some words join two roots. Put both meanings together.", "tele (far) + scope (see) = telescope: a tool to see far things"],
      ["Spelling can change", "A root can change its spelling a little in different words.", "scrib / script (write): describe, manuscript"],
      ["Check with the sentence", "Use the root as a clue, then check that the meaning fits the sentence.", "The fireworks were spectacular. (spect = look → amazing to look at)"]
    ],
    mistakes: [
      "Guessing from how a word sounds instead of finding the root.",
      "Mixing up roots that look similar, such as aud (hear) and auto (self).",
      "Forgetting to check that the meaning makes sense in the sentence."
    ]
  },
  qs: [
    rt("bio", "Greek", "life", "biology", ["the study of living things", "the study of the stars", "a tool for measuring", "a written message"], "Bio means life, and -logy means study of, so biology is the study of living things.", "easy"),
    rt("tele", "Greek", "far", "telephone", ["a device for hearing sounds from far away", "a device for seeing small things", "a loud musical instrument", "a short written note"], "Tele means far and phon means sound, so a telephone carries sound from far away.", "easy"),
    rt("micro", "Greek", "small", "microscope", ["a tool for seeing very small things", "a tool for hearing", "a very large telescope", "a small book"], "Micro means small and scope means see, so a microscope helps you see tiny things.", "easy"),
    rt("geo", "Greek", "earth", "geography", ["the study of Earth's land and places", "the study of animals", "the study of numbers", "the study of music"], "Geo means earth and graph means write, so geography describes Earth's land and places.", "easy"),
    rt("auto", "Greek", "self", "autograph", ["a person's own signature", "a photo of a car", "a machine that writes", "a story about cars"], "Auto means self and graph means write, so an autograph is your name written by yourself.", "medium"),
    rt("chron", "Greek", "time", "chronological", ["arranged in time order", "arranged by size", "arranged by color", "arranged in alphabetical order"], "Chron means time, so chronological order is the order in which events happened.", "medium"),
    rt("therm", "Greek", "heat", "thermometer", ["an instrument that measures temperature", "an instrument that measures distance", "a heater for a room", "a weather map"], "Therm means heat and meter means measure, so a thermometer measures heat.", "easy"),
    rt("photo", "Greek", "light", "photograph", ["a picture made using light", "a letter written by hand", "a sound recording", "a bright lamp"], "Photo means light and graph means write, so a photograph is a picture made with light.", "easy"),
    rt("phon", "Greek", "sound", "symphony", ["a long piece of music played by an orchestra", "a quiet room", "a telephone call", "a painting"], "Phon means sound and sym means together, so a symphony is many sounds played together.", "medium"),
    rt("hydr", "Greek", "water", "hydrant", ["a pipe that supplies water for firefighters", "a machine that makes fire", "a tool for digging", "a kind of road sign"], "Hydr means water, so a hydrant is where firefighters get water.", "medium"),
    rt("graph", "Greek", "write", "biography", ["a written story of a person's life", "a drawing of a plant", "a science experiment", "a list of words"], "Bio means life and graph means write, so a biography is a written life story.", "medium"),
    rt("logy", "Greek", "study of", "geology", ["the study of rocks and the earth", "the study of the sky", "the study of history", "the study of language"], "Geo means earth and -logy means study of, so geology is the study of the earth and its rocks.", "medium"),
    rt("meter", "Greek", "measure", "perimeter", ["the distance measured around a shape", "the space inside a shape", "a tool for drawing circles", "the middle of a shape"], "Peri means around and meter means measure, so a perimeter is the distance around a shape.", "hard"),
    rt("tele", "Greek", "far", "television", ["a device that shows pictures sent from far away", "a tool for seeing tiny things", "a device that records your voice", "a camera for close-up photos"], "Tele means far and vis means see, so television lets you see things from far away.", "easy"),
    rt("port", "Latin", "carry", "portable", ["easy to carry", "very heavy", "made of metal", "easy to break"], "Port means carry and -able means can be, so portable means able to be carried.", "easy"),
    rt("dict", "Latin", "say", "predict", ["to say what will happen before it happens", "to forget something", "to write a long letter", "to listen carefully"], "Pre means before and dict means say, so predict means to say something before it happens.", "medium"),
    rt("spect", "Latin", "look", "spectator", ["a person who watches an event", "a person who plays a sport", "a person who sells tickets", "a person who builds a stadium"], "Spect means look, so a spectator is someone who watches.", "easy"),
    rt("rupt", "Latin", "break", "erupt", ["to burst out suddenly", "to cool down slowly", "to fix something", "to fall asleep"], "Rupt means break and e- means out, so erupt means to break or burst out.", "medium"),
    rt("aqua", "Latin", "water", "aquarium", ["a tank of water for fish", "a garden of flowers", "a room full of books", "a cage for birds"], "Aqua means water, so an aquarium is a water tank for fish.", "easy"),
    rt("struct", "Latin", "build", "construct", ["to build", "to destroy", "to clean", "to measure"], "Struct means build, so construct means to build.", "easy"),
    rt("script", "Latin", "write", "manuscript", ["a document written by hand", "a song played on a drum", "a map of a city", "a photo album"], "Manu means hand and script means write, so a manuscript is written by hand.", "hard"),
    rt("vis", "Latin", "see", "visible", ["able to be seen", "able to be heard", "too small to see", "very loud"], "Vis means see and -ible means can be, so visible means able to be seen.", "easy"),
    rt("aud", "Latin", "hear", "audience", ["a group of people who listen or watch", "a group of players", "a group of builders", "a group of animals"], "Aud means hear, so an audience is the people who listen.", "easy"),
    rt("terr", "Latin", "land", "terrain", ["the type of land in an area", "the weather in an area", "the people in an area", "the buildings in an area"], "Terr means land, so terrain describes the land.", "medium"),
    rt("ject", "Latin", "throw", "eject", ["to throw or push out", "to pull in", "to hold tightly", "to fix carefully"], "E- means out and ject means throw, so eject means to throw out.", "medium"),
    rt("tract", "Latin", "pull", "tractor", ["a vehicle that pulls farm machines", "a boat that carries fish", "a machine that cuts hair", "a plane that sprays crops"], "Tract means pull, so a tractor is a vehicle that pulls heavy loads.", "medium"),
    rt("mot", "Latin", "move", "motor", ["a machine that makes something move", "a road sign", "a kind of fuel", "a seat in a car"], "Mot means move, so a motor makes things move.", "easy"),
    rt("duc", "Latin", "lead", "conduct", ["to lead or direct", "to follow quietly", "to break apart", "to write down"], "Duc means lead, so to conduct an orchestra is to lead it.", "hard"),
    rt("rupt", "Latin", "break", "interrupt", ["to break into a conversation", "to agree with someone", "to speak very softly", "to finish a story"], "Inter means between and rupt means break, so interrupt means to break in while someone is speaking.", "hard"),
    rt("port", "Latin", "carry", "import", ["to bring goods into a country", "to sell goods to another country", "to make goods by hand", "to throw goods away"], "Im- means in and port means carry, so import means to carry goods in.", "medium"),
    mc(WR("see"), ["vision", "portable", "erupt", "audience"], "Vision contains vis, which means see.", "which", "easy"),
    mc(WR("hear"), ["audio", "dictate", "terrain", "structure"], "Audio contains aud, which means hear.", "which", "easy"),
    mc(WR("write"), ["autograph", "telescope", "thermos", "hydrant"], "Autograph contains graph, which means write.", "which", "medium"),
    mc(WR("carry"), ["transport", "spectacle", "rupture", "aquatic"], "Transport contains port, which means carry.", "which", "medium"),
    mc(WR("life"), ["biology", "geology", "chronic", "microphone"], "Biology contains bio, which means life.", "which", "easy"),
    mc(WR("small"), ["microbe", "telephone", "photograph", "dictionary"], "Microbe contains micro, which means small.", "which", "medium"),
    mc(WR("time"), ["chronicle", "geography", "autograph", "telegram"], "Chronicle contains chron, which means time.", "which", "hard"),
    mc(WR("land"), ["territory", "tractor", "injection", "inspect"], "Territory contains terr, which means land.", "which", "medium"),
    mc(WR("break"), ["rupture", "report", "visit", "audit"], "Rupture contains rupt, which means break.", "which", "medium"),
    mc(WR("far"), ["telegraph", "biology", "thermal", "structure"], "Telegraph contains tele, which means far.", "which", "easy"),
    pk(CX, "The speaker's voice was barely **audible** from the back row. (aud = hear)", ["able to be heard", "able to be seen", "very loud", "easy to carry"], "Aud means hear, so audible means able to be heard.", "context", "medium"),
    pk(CX, "Our class read about the **hydroelectric** power from the Aswan High Dam. (hydr = water)", ["made by moving water", "made by burning coal", "made by the sun", "made by the wind"], "Hydr means water, so hydroelectric power is electricity made from moving water.", "context", "hard"),
    pk(CX, "The **spectacular** fireworks lit up the Cairo sky. (spect = look)", ["amazing to look at", "very quiet", "very small", "hard to hear"], "Spect means look, so spectacular means amazing to look at.", "context", "medium"),
    pk(CX, "Mr. Adel will **dictate** the sentences for our spelling test. (dict = say)", ["say aloud for others to write", "erase from the board", "hand out on paper", "draw as pictures"], "Dict means say, so dictate means to say words aloud for others to write.", "context", "medium"),
    pk(CX, "The **thermal** blanket kept the hikers warm. (therm = heat)", ["holding in heat", "very heavy", "waterproof", "brightly colored"], "Therm means heat, so a thermal blanket holds in heat.", "context", "medium"),
    pk(CX, "The ancient **inscription** on the temple wall was hard to read. (scrib / script = write)", ["words carved or written on something", "a painting of animals", "a crack in the stone", "a hidden door"], "Script means write, so an inscription is writing carved on a surface.", "context", "hard"),
    pk(CX, "We need a **portable** fan for the trip to Siwa. (port = carry)", ["easy to carry", "very powerful", "very old", "noisy"], "Port means carry, so portable means easy to carry.", "context", "easy"),
    pk(CX, "The doctor will **inject** the medicine into your arm. (ject = throw)", ["force into", "pull out of", "rub onto", "wrap around"], "In means into and ject means throw, so inject means to force something into.", "context", "hard"),
    pk(CX, "The **microphone** made the singer's voice louder. (micro = small, phon = sound)", ["a device that makes small sounds louder", "a device that takes photos", "a small speaker for music", "a tool for writing songs"], "Micro means small and phon means sound, so a microphone picks up small sounds and makes them louder.", "context", "hard"),
    pk(CX, "The **autobiography** told the story of the famous swimmer. (auto = self, bio = life, graph = write)", ["a life story written by the person themselves", "a life story written by a friend", "a book about cars", "a book of photos"], "Auto (self) + bio (life) + graph (write) = a life story written by oneself.", "context", "hard")
  ]
};

/* ---------- V.3 Words with sub- ---------- */
const SU = 'The prefix **sub-** means "under" or "below."';
const SP = 'The prefix **sub-** can also mean "a smaller part of" or "lower in rank."';
const sm = (s, word, o, ex, tag, lv) => pk(`What does the word ${word} mean?`, s, o, ex, tag, lv);
const SW = m => `Which word means "${m}"?`;
const BW = "What does the bold word mean?";
const v3 = {
  id: "v3", code: "V.3", unit: "Vocabulary", grade: "Grade 6",
  title: "Words with sub-",
  tags: { meaning: "sub- = under or below", part: "sub- = smaller part or lower rank", which: "Choose the sub- word", context: "sub- words in sentences", prefix: "The prefix sub-" },
  learn: {
    intro: "The prefix sub- usually means under or below. It can also mean a smaller part of something or lower in rank. Add the meaning of sub- to the meaning of the base word.",
    rules: [
      ["sub- = under or below", "Something that is under or below something else.", "submarine (under the sea), subway (under the ground), subzero (below zero)"],
      ["sub- = a smaller part", "A smaller part inside a bigger whole.", "subgroup, subtopic, subheading, subdivide"],
      ["sub- = lower in rank or quality", "Less important or not as good.", "subordinate (lower in rank), substandard (below the standard)"]
    ],
    pairsTitle: "Base word + sub-",
    pairsCols: ["Word", "Meaning"],
    pairs: [["submarine", "a ship that travels under the sea"], ["subway", "a train that runs under the ground"], ["submerge", "to go under water"], ["subzero", "below zero"], ["subheading", "a smaller heading under the main heading"], ["subtotal", "the total of part of a list"]],
    tricky: [
      ["Not every sub is a prefix", "Only call sub- a prefix when the rest of the word is a base word with its own meaning.", "sub + marine ✓ · sudden, sugar (no prefix)"],
      ["Opposites", "Some sub- words have opposites with other prefixes.", "submerge (go under) ↔ emerge (come out)"],
      ["Use the sentence", "Decide whether sub- means under or a smaller part by reading the sentence.", "The report has three subtopics. (smaller parts)"]
    ],
    mistakes: [
      "Reading sub- as super- (above): a submarine goes under the sea, not above it.",
      "Thinking every word that starts with su- has the prefix sub-.",
      "Forgetting the base word's meaning when working out the whole word."
    ]
  },
  qs: [
    sm(SU, "submarine", ["a ship that travels under the sea", "a ship that sails on the surface", "a plane that flies over the sea", "a beach by the sea"], "Sub- means under and marine means sea, so a submarine travels under the sea.", "meaning", "easy"),
    sm(SU, "subway", ["a train that runs under the ground", "a road over a bridge", "a path through a park", "a high railway"], "Sub- means under, so a subway runs under the ground.", "meaning", "easy"),
    sm(SU, "submerge", ["to put or go under water", "to come out of water", "to dry something", "to float on top"], "Sub- means under, so submerge means to go under water.", "meaning", "easy"),
    sm(SU, "subsoil", ["the layer of soil below the top layer", "the top layer of soil", "sand on a beach", "soil in a flower pot"], "Sub- means below, so subsoil lies below the topsoil.", "meaning", "medium"),
    sm(SU, "subzero", ["below zero degrees", "exactly zero degrees", "above zero degrees", "very hot"], "Sub- means below, so subzero means below zero.", "meaning", "easy"),
    sm(SU, "substandard", ["below the usual standard; not good enough", "better than the standard", "exactly the standard", "a new standard"], "Sub- means below, so substandard means below the expected level.", "meaning", "medium"),
    sm(SU, "subtitles", ["words at the bottom of a screen that show what is said", "the main title of a book", "the names of actors", "songs in a movie"], "Sub- means under, so subtitles appear under the picture on a screen.", "meaning", "medium"),
    sm(SU, "subheading", ["a smaller heading under the main heading", "the biggest heading on a page", "the last line of a page", "a picture caption"], "Sub- means under, so a subheading sits under a main heading.", "meaning", "medium"),
    sm(SP, "subtotal", ["the total of part of a list, before the rest is added", "the final total", "a total that is wrong", "the number of items"], "Sub- means a smaller part, so a subtotal is the total of only part of the list.", "meaning", "hard"),
    sm(SU, "subtropical", ["just below or near the tropics", "very far from the tropics", "inside a rainforest", "near the North Pole"], "Sub- means below or near, so subtropical areas lie just outside the tropics.", "meaning", "hard"),
    sm(SP, "subgroup", ["a smaller group inside a larger group", "a group that is bigger than others", "a group with no members", "the leader of a group"], "Sub- means a smaller part, so a subgroup is part of a bigger group.", "part", "easy"),
    sm(SP, "subtopic", ["a smaller topic within a main topic", "the main topic", "a topic no one likes", "the title of a book"], "Sub- means a smaller part, so a subtopic belongs to a main topic.", "part", "easy"),
    sm(SP, "subcategory", ["a smaller category inside a larger one", "the largest category", "a list with no order", "a wrong category"], "Sub- means a smaller part, so a subcategory sits inside a bigger category.", "part", "medium"),
    sm(SP, "subset", ["a smaller set made from part of a larger set", "a set bigger than the first", "a set with no numbers", "a set that is complete"], "Sub- means a smaller part, so a subset is part of a larger set.", "part", "medium"),
    sm(SP, "subdivide", ["to divide a part into even smaller parts", "to join parts together", "to count parts", "to make something bigger"], "Sub- means a smaller part, so subdivide means to split parts into smaller parts.", "part", "medium"),
    sm(SP, "subcommittee", ["a small committee formed from a larger one", "the main committee", "a committee with no members", "a party for a committee"], "Sub- means a smaller part, so a subcommittee is a small group from a larger committee.", "part", "hard"),
    sm(SP, "subordinate", ["a person lower in rank", "the person in charge", "a person of equal rank", "a visitor"], "Sub- means lower in rank, so a subordinate works under someone else.", "part", "hard"),
    mc(SW("a train that runs under the ground"), ["subway", "railway", "highway", "doorway"], "Sub- means under, so a subway runs under the ground.", "which", "easy"),
    mc(SW("to go under water"), ["submerge", "emerge", "merge", "surge"], "Sub- means under, so submerge means to go under water.", "which", "medium"),
    mc(SW("below freezing"), ["subzero", "heatwave", "boiling", "lukewarm"], "Sub- means below, so subzero means below zero.", "which", "easy"),
    mc(SW("a smaller part of a group"), ["subgroup", "regroup", "grouping", "grouped"], "Sub- means a smaller part, so a subgroup is part of a group.", "which", "medium"),
    mc(SW("a heading under a main heading"), ["subheading", "heading", "headline", "overhead"], "Sub- means under, so a subheading sits under a main heading.", "which", "easy"),
    mc(SW("a boat that travels underwater"), ["submarine", "sailboat", "marine", "ferry"], "Sub- means under, so a submarine travels underwater.", "which", "easy"),
    mc(SW("below the usual level of quality"), ["substandard", "standard", "outstanding", "standardize"], "Sub- means below, so substandard means below the usual level.", "which", "medium"),
    mc(SW("the layer of earth under the topsoil"), ["subsoil", "topsoil", "soil", "soiled"], "Sub- means under, so subsoil is under the topsoil.", "which", "medium"),
    pk(BW, "The movie had English **subtitles**, so we could understand the Arabic.", ["written words on the screen that show what is said", "songs at the end of the movie", "the movie's main title", "pictures on the poster"], "Subtitles appear under the picture and show the words being spoken.", "context", "medium"),
    pk(BW, "Divers saw colorful coral when they **submerged** in the Red Sea.", ["went under the water", "came out of the water", "dried off on the boat", "swam on the surface"], "Sub- means under, so the divers went under the water.", "context", "easy"),
    pk(BW, "We rode the **subway**, which runs beneath the streets of Cairo.", ["an underground train", "a city bus", "a bridge", "a taxi"], "Sub- means under, so a subway is a train under the ground.", "context", "easy"),
    pk(BW, "At night, the temperature in the mountains dropped to **subzero** levels.", ["below zero", "above zero", "exactly zero", "very hot"], "Sub- means below, so the temperature fell below zero.", "context", "easy"),
    pk(BW, "Our science report has three **subtopics**.", ["smaller topics within the main topic", "pictures", "main titles", "spelling mistakes"], "Sub- means a smaller part, so subtopics are parts of the main topic.", "context", "easy"),
    pk(BW, "The teacher asked us to **subdivide** each group into pairs.", ["divide into smaller parts", "join together", "count", "send home"], "Sub- means a smaller part, so subdivide means to split into smaller parts.", "context", "medium"),
    pk(BW, "The builder refused to use **substandard** bricks.", ["of lower quality than acceptable", "very expensive", "brand new", "extra strong"], "Sub- means below, so substandard bricks are below the expected quality.", "context", "medium"),
    pk(BW, "Farmers checked the water in the **subsoil** before planting.", ["soil beneath the surface layer", "soil on top of the field", "soil in a pot", "sand in the desert"], "Sub- means under, so subsoil lies beneath the surface.", "context", "medium"),
    pk(BW, "Before tax, the **subtotal** on the receipt was 200 pounds.", ["the total of the items before extras are added", "the final amount paid", "the change given back", "the price of one item"], "Sub- means a smaller part, so the subtotal is only part of the final total.", "context", "hard"),
    pk(BW, "The captain gave orders to his **subordinates**.", ["people of lower rank", "his bosses", "his friends", "the passengers"], "Sub- means lower in rank, so subordinates work under the captain.", "context", "hard"),
    pk(BW, "The **submarine** stayed deep below the waves for weeks.", ["an underwater ship", "a fishing boat", "an island", "a lighthouse"], "Sub- means under and marine means sea, so a submarine travels under the sea.", "context", "easy"),
    pk(BW, "The farm is in a **subtropical** area with mild winters.", ["just outside the tropics, with warm weather", "near the North Pole", "high in the mountains", "in the middle of the ocean"], "Subtropical areas lie just outside the tropics and are warm.", "context", "hard"),
    pk(BW, "The **subheadings** in the article made it easy to find information.", ["smaller headings under the main one", "pictures with captions", "page numbers", "the author's name"], "Sub- means under, so subheadings sit under the main heading.", "context", "medium"),
    mc("Which word begins with the prefix sub-?", ["submerge", "sunny", "summer", "supper"], "Submerge is sub- + merge; the other words do not contain the prefix.", "prefix", "easy"),
    mc("Which word begins with the prefix sub-?", ["subway", "super", "sudden", "sugar"], "Subway is sub- + way; the other words do not contain the prefix.", "prefix", "easy"),
    mc("Marine means \"of the sea.\" What does submarine mean?", ["under the sea", "above the sea", "across the sea", "near the sea"], "Sub- means under, so submarine means under the sea.", "prefix", "medium"),
    mc("What is the temperature if it is subzero?", ["below zero", "exactly zero", "above zero", "around twenty degrees"], "Sub- means below, so subzero is below zero.", "prefix", "easy"),
    mc("Which pair of words has opposite meanings?", ["submerge / emerge", "subway / underground train", "subtopic / smaller topic", "subzero / below zero"], "Submerge means go under water, and emerge means come out of it.", "prefix", "hard"),
    mc("What does the prefix sub- mean in subheading?", ["under or below", "again", "not", "before"], "A subheading is a heading under the main heading.", "prefix", "easy"),
    mc("What does sub- mean in subgroup?", ["a smaller part of", "against", "many", "after"], "A subgroup is a smaller part of a group.", "prefix", "medium"),
    mc(SW("a smaller category inside a bigger category"), ["subcategory", "category", "recategorize", "categorical"], "Sub- means a smaller part, so a subcategory is inside a bigger category.", "which", "medium"),
    mc("Which prefix can you add to title to make a word for words shown at the bottom of a film screen?", ["sub", "re", "un", "pre"], "Sub + title = subtitle, words shown under the picture.", "prefix", "medium"),
    mc("Which prefix makes merge mean \"to go under water\"?", ["sub", "e", "re", "pre"], "Sub + merge = submerge, to go under water.", "prefix", "hard"),
    mc(SW("to divide something that is already divided"), ["subdivide", "divide", "dividend", "divisible"], "Sub- means a smaller part, so subdivide means to divide the parts again.", "which", "hard"),
    mc("Which sentence uses a sub- word correctly?", ["The submarine dove under the waves.", "The submarine flew above the clouds.", "The subway sailed across the lake.", "The subzero desert was boiling hot."], "A submarine travels under water, so only the first sentence makes sense.", "context", "hard")
  ]
};

/* ---------- TT.1 Correct capitalization errors ---------- */
const CC = "Which sentence is capitalized correctly?";
const SH = "Which word in the sentence should be capitalized?";
const WR2 = "Which word is capitalized incorrectly?";
const tt1 = {
  id: "tt1", code: "TT.1", unit: "Capitalization", grade: "Grade 6",
  title: "Correct capitalization errors",
  tags: { names: "Names of people and places", dates: "Days, months and holidays", titles: "Titles of works and people", first: "First words, I and letters", tricky: "Seasons, directions, family words and subjects" },
  learn: {
    intro: "Capital letters mark the start of a sentence and the names of particular people, places, things and dates. Find the word that breaks a capitalization rule and fix it.",
    rules: [
      ["Always capitalize", "The first word of a sentence, the pronoun I, names of people and places, days, months, holidays and languages.", "Karim and I visited Giza on Friday in April. We speak Arabic."],
      ["Titles of works", "Capitalize the first word, the last word and all important words. Short words like a, the, of, on and and stay small unless they come first.", "The Secret Garden · \"Life on the Nile\""],
      ["Titles of people", "Capitalize a title used before a name, and abbreviations like Mr., Mrs., Ms. and Dr.", "Dr. Samir · Doctor Hany · Uncle Ramy"],
      ["Letters and quotations", "Capitalize the greeting, the first word of the closing and the first word of a quotation.", "Dear Aunt Huda, · Your friend, · Mom said, \"Please wash your hands.\""]
    ],
    pairsTitle: "Capital or small letter?",
    pairsCols: ["Small letter", "Capital letter"],
    pairs: [["summer", "Saturday"], ["north", "North Africa"], ["my mom", "Thanks, Mom!"], ["math", "English"], ["the president of the club", "President Lincoln"], ["the sea", "the Red Sea"]],
    tricky: [
      ["Seasons and directions", "Seasons and compass directions are not capitalized. A direction that is part of a place name is.", "every summer · drive north · South Africa"],
      ["Family words", "Capitalize a family word used as a name or before a name, but not after my, his or her.", "Can I go, Mom? · Uncle Ramy · my mom"],
      ["School subjects", "Subjects are not capitalized, but languages always are.", "math, history · English, French"]
    ],
    mistakes: [
      "Capitalizing seasons such as Winter or Summer.",
      "Writing a small i for the pronoun I.",
      "Capitalizing every word in a title, including short words like of and the."
    ]
  },
  qs: [
    pk(SH, "Our class visited the pyramids in giza.", ["giza", "class", "pyramids", "visited"], "Giza is the name of a particular city, so it needs a capital letter.", "names", "easy"),
    pk(SH, "Yesterday ahmed found a shell on the beach.", ["ahmed", "shell", "beach", "found"], "Ahmed is a person's name, so it needs a capital letter.", "names", "easy"),
    pk(SH, "The nile flows through many countries.", ["nile", "flows", "countries", "many"], "The Nile is the name of a particular river.", "names", "easy"),
    mc(CC, ["We flew to Paris, France, last year.", "We flew to paris, France, last year.", "We flew to Paris, france, last year."], "Both Paris and France are names of places, so both are capitalized.", "names", "easy"),
    mc(CC, ["Dr. Samir works at a hospital in Tanta.", "dr. Samir works at a hospital in Tanta.", "Dr. samir works at a hospital in Tanta."], "Dr. begins the sentence and is a title, and Samir is a name.", "names", "medium"),
    pk(SH, "Mariam's dog, max, loves to chase balls.", ["max", "dog", "chase", "balls"], "Max is the name of a particular pet.", "names", "easy"),
    mc(CC, ["The Red Sea is famous for its coral reefs.", "The red Sea is famous for its coral reefs.", "The Red sea is famous for its coral reefs."], "Red Sea is one name, so both words are capitalized.", "names", "medium"),
    mc(CC, ["My uncle studies at Cairo University.", "My uncle studies at cairo University.", "My Uncle studies at Cairo university."], "Cairo University is a name, and uncle after my is not capitalized.", "names", "medium"),
    pk(WR2, "Laila bought fresh Bread at the market in Luxor.", ["Bread", "Laila", "Luxor"], "Bread is a common noun, so it should not be capitalized.", "names", "medium"),
    mc(CC, ["We speak Arabic and English at home.", "We speak arabic and English at home.", "We speak Arabic and english at home."], "Languages are always capitalized.", "names", "medium"),
    pk(SH, "Our holiday starts on monday.", ["monday", "holiday", "starts", "our"], "Days of the week are always capitalized.", "dates", "easy"),
    pk(SH, "My birthday is in april.", ["april", "birthday", "my", "is"], "Months are always capitalized.", "dates", "easy"),
    pk(SH, "We visit Grandma every eid.", ["eid", "visit", "every", "we"], "Eid is the name of a holiday, so it is capitalized.", "dates", "easy"),
    mc(CC, ["School ends in June.", "School ends in june.", "school ends in June."], "The sentence starts with a capital and June is a month.", "dates", "easy"),
    mc(CC, ["Ramadan starts next week.", "ramadan starts next week.", "Ramadan Starts next week."], "Ramadan is the name of a month and starts the sentence; starts is not a name.", "dates", "easy"),
    mc(CC, ["The parade is on Saturday, October 6.", "The parade is on saturday, October 6.", "The parade is on Saturday, october 6."], "Days and months are both capitalized.", "dates", "medium"),
    pk(WR2, "On Friday, we celebrated Mother's day with a cake.", ["day", "Friday", "Mother's", "On"], "Mother's Day is the name of a holiday, so Day needs a capital too.", "dates", "hard"),
    mc(CC, ["We watched fireworks on New Year's Eve.", "We watched fireworks on new year's eve.", "We watched fireworks on New year's Eve."], "Every word in the holiday name New Year's Eve is capitalized.", "dates", "medium"),
    pk(SH, "We have no school on thursday.", ["thursday", "school", "have", "no"], "Days of the week are always capitalized.", "dates", "easy"),
    mc(CC, ["I read Charlotte's Web last week.", "I read charlotte's web last week.", "I read Charlotte's web last week."], "Both important words in a book title are capitalized.", "titles", "medium"),
    mc(CC, ["My favorite book is The Secret Garden.", "My favorite book is the secret garden.", "My favorite book is The secret Garden."], "The first word and all important words of a title are capitalized.", "titles", "medium"),
    mc(CC, ["Have you seen the movie Finding Nemo?", "Have you seen the movie finding nemo?", "Have you seen the movie Finding nemo?"], "Both words in the movie title are capitalized.", "titles", "medium"),
    mc(CC, ["We read a poem called \"The Road Not Taken.\"", "We read a poem called \"The road not taken.\"", "We read a poem called \"the Road Not Taken.\""], "The first word and important words of the title are capitalized.", "titles", "hard"),
    mc(CC, ["The title of my report is \"Life on the Nile.\"", "The title of my report is \"Life On The Nile.\"", "The title of my report is \"life on the Nile.\""], "Short words like on and the stay small inside a title.", "titles", "hard"),
    mc(CC, ["Mr. Fahmy is our new coach.", "mr. Fahmy is our new coach.", "Mr. fahmy is our new coach."], "The title Mr. and the name Fahmy are both capitalized.", "titles", "easy"),
    mc(CC, ["Our school principal is Mrs. Nabil.", "Our School Principal is Mrs. Nabil.", "Our school principal is mrs. Nabil."], "Principal is not capitalized when used alone, but Mrs. is.", "titles", "medium"),
    mc(CC, ["The president of the club gave a speech.", "The President of the club gave a speech.", "the president of the club gave a speech."], "A title used alone, not before a name, is not capitalized.", "titles", "hard"),
    mc(CC, ["We asked Doctor Hany for advice.", "We asked doctor Hany for advice.", "We asked Doctor hany for advice."], "A title before a name is capitalized, and so is the name.", "titles", "medium"),
    pk(SH, "the bus was late again.", ["the", "bus", "late", "again"], "The first word of a sentence is always capitalized.", "first", "easy"),
    mc(CC, ["Karim and I went fishing.", "Karim and i went fishing.", "karim and I went fishing."], "The pronoun I and the name Karim are always capitalized.", "first", "easy"),
    mc(CC, ["Mom said, \"Please wash your hands.\"", "Mom said, \"please wash your hands.\"", "mom said, \"Please wash your hands.\""], "The first word of a quotation and of the sentence are capitalized.", "first", "medium"),
    mc(CC, ["\"Where are my keys?\" asked Dad.", "\"where are my keys?\" asked Dad.", "\"Where are my keys?\" Asked Dad."], "The quotation starts with a capital, but asked continues the sentence.", "first", "medium"),
    pk(SH, "Sami asked if i could come over.", ["i", "asked", "come", "over"], "The pronoun I is always capitalized.", "first", "easy"),
    mc("Which letter greeting is capitalized correctly?", ["Dear Aunt Huda,", "dear aunt Huda,", "Dear aunt huda,"], "In a greeting, Dear, the title Aunt before a name and the name are capitalized.", "first", "medium"),
    mc("Which letter closing is capitalized correctly?", ["Your friend, Nour", "your Friend, Nour", "Your Friend, nour"], "Only the first word of a closing and the name are capitalized.", "first", "hard"),
    mc(CC, ["We go to the beach every summer.", "We go to the beach every Summer.", "We go to the Beach every summer."], "Seasons and common nouns like beach are not capitalized.", "tricky", "easy"),
    mc(CC, ["Drive north until you reach Aswan.", "Drive North until you reach Aswan.", "Drive north until you reach aswan."], "Compass directions are not capitalized, but city names are.", "tricky", "medium"),
    mc(CC, ["My mom works at a bank.", "My Mom works at a bank.", "my mom works at a bank."], "Mom after my is a common noun, so it is not capitalized.", "tricky", "medium"),
    mc(CC, ["Can I go outside, Mom?", "Can I go outside, mom?", "can I go outside, Mom?"], "Mom used as a name is capitalized.", "tricky", "medium"),
    mc(CC, ["I have math and science today.", "I have Math and Science today.", "I have math and Science today."], "School subjects are not capitalized.", "tricky", "medium"),
    mc(CC, ["We study English, French and history.", "We study english, French and history.", "We study English, French and History."], "Languages are capitalized, but history is a subject, so it is not.", "tricky", "hard"),
    pk(WR2, "In the Winter, we visit my grandparents in Aswan.", ["Winter", "In", "Aswan"], "Seasons are not capitalized, so winter needs a small letter.", "tricky", "medium"),
    pk(WR2, "My Aunt lives in the south of Egypt.", ["Aunt", "My", "Egypt"], "Aunt after my is not used as a name, so it is not capitalized.", "tricky", "hard"),
    mc(CC, ["They live in South Africa.", "They live in south Africa.", "They live in South africa."], "South is part of the country's name here, so it is capitalized.", "tricky", "hard"),
    mc(CC, ["My dad and Uncle Ramy fixed the car.", "My Dad and uncle Ramy fixed the car.", "my dad and Uncle Ramy fixed the car."], "Uncle before a name is capitalized, but dad after my is not.", "tricky", "hard"),
    pk(SH, "We swam in the Mediterranean Sea near alexandria.", ["alexandria", "Mediterranean", "Sea", "swam"], "Alexandria is the name of a city, so it needs a capital letter.", "names", "medium"),
    mc(CC, ["Last Tuesday was very hot.", "Last tuesday was very hot.", "last Tuesday was very hot."], "The first word and the day of the week are capitalized.", "dates", "easy"),
    pk(SH, "Our class put on a play called The lion and the Mouse.", ["lion", "class", "play", "called"], "Lion is an important word in the title, so it needs a capital letter.", "titles", "hard"),
    pk(SH, "When the movie ended, everyone clapped. then we went home.", ["then", "movie", "everyone", "home"], "Then begins a new sentence, so it needs a capital letter.", "first", "medium"),
    mc(CC, ["Our teacher, Ms. Rania, teaches geography.", "Our Teacher, Ms. Rania, teaches geography.", "Our teacher, ms. Rania, teaches Geography."], "Ms. and Rania are capitalized; teacher and geography are not.", "tricky", "hard")
  ]
};

window.GRAMMAR = (window.GRAMMAR || []).concat([jj2, gg8, tt1]);
window.READSKILLS = (window.READSKILLS || []).concat([f3, w1, v3]);
})();
