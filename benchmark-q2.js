// Quarter 2 Benchmark: Elements of Drama and Grammar 2.5 (new lessons from the teacher's chart and minilesson), extra Text Structure practice,
// and the Opinion Essay pages 3.2, 3.5 and 3.7 (the student model is summarized, not copied).
// Scripts, passages and questions are original. The correct option is always listed first; options are shuffled when shown.
(function () {
const rows = (lv, list) => list.map(([tag, q, s, o, ex]) => ({ t: s ? "pick" : "mc", q, s, o, a: 0, ex, tag, lv }));
const R = window.READSKILLS, W = window.WRITING;

/* ---------- Elements of Drama ---------- */
const EL = "Which element of drama is the bold part?";
const FX = "Read the script.\n";
const KITE = "Scene 1. A rooftop in Cairo, late afternoon.\nLINA: (pointing up) Look! The kite is stuck on the tower.\nOMAR: I told you the string was too short.\nNARRATOR: The wind grew stronger, and the sky turned gray.\nLINA: (climbing onto a box) Then I will go and get it!";
const SHOP = "Act 2, Scene 1. A clock shop, midnight. Every clock shows a different time.\nMR. FARID: (whispering) Do not touch the gold one.\nHANA: Why? What will happen?\n(All the clocks stop. The lights go out.)\nMR. FARID: That will happen.";
const drama = {
  id: "rd1", code: "Elements of drama", grade: "Grade 6", unit: "Fiction",
  title: "Elements of drama",
  tags: { people: "Script, cast and narrator", parts: "Setting, acts and scenes", lines: "Dialogue, tags and stage directions", read: "Reading a script" },
  learn: { intro: "A drama or play is a story performed by actors on a stage.",
    slides: [
      { t: "Script, cast and narrator", rules: ["Script: the text of the play.", "Cast of characters: all of the characters, usually portrayed by actors.", "Narrator: the person who tells what happens during the play."] },
      { t: "Setting", rules: ["Setting: the time and place in the play.", "Ask two questions: Where are we? When is it?"], ex: ["[[A rooftop in Cairo,|place]] [[late afternoon.|time]]"] },
      { t: "Acts and scenes", rules: ["Act: a chapter in a play that contains more than one scene.", "Scene: the action that takes place in a single setting.", "When the time or place changes, a new scene usually begins."],
        table: { head: ["A play", "What is inside"], rows: [["Act 1", "Scene 1 · Scene 2"], ["Act 2", "Scene 1 · Scene 2 · Scene 3"]] } },
      { t: "Dialogue, character tags and stage directions", rules: ["Dialogue: the words said by the characters.", "Character tags: labels before lines of dialogue to show which character is speaking.", "Stage directions: written instructions telling the actors what to do. They are often in parentheses, and actors do not say them aloud."],
        ex: ["[[LINA:|character tag]] [[(pointing up)|stage direction]] [[Look! The kite is stuck!|dialogue]]"] },
      { t: "A play or a story?", rules: ["Both have characters, a setting and events. They look different on the page."],
        table: { head: ["In a story", "In a play"], rows: [["chapters", "acts and scenes"], ["“Look!” said Lina, pointing up.", "LINA: (pointing up) Look!"], ["quotation marks", "character tags"], ["written mainly to be read", "written to be performed on a stage"]] } }
    ] },
  qs: [
    ...rows("easy", [
      ["people", "What is a drama?", "", ["a story performed by actors on a stage", "a list of facts about a topic", "a poem that always rhymes", "a letter to a friend"], "A drama, or play, is a story that actors perform on a stage."],
      ["people", "What is the script?", "", ["the text of the play", "the place where actors stand", "the person who sells tickets", "the clothes the actors wear"], "The script is the written text that the actors use."],
      ["people", "What is the cast of characters?", "", ["all of the characters in the play", "the people watching the play", "the first scene of the play", "the instructions for the actors"], "The cast lists all the characters, who are usually portrayed by actors."],
      ["people", "What does the narrator do in a play?", "", ["tells what happens during the play", "paints the stage", "writes the character tags", "claps at the end"], "The narrator is the person who tells what happens during the play."],
      ["parts", "What is the setting of a play?", "", ["the time and place", "the words the characters say", "the number of actors", "the title"], "Setting means when and where the action happens."],
      ["lines", "What is dialogue?", "", ["the words said by the characters", "the instructions to the actors", "the list of characters", "the time and place"], "Dialogue is what the characters say to each other."],
      ["lines", "What are stage directions?", "", ["written instructions telling the actors what to do", "a map to the theater", "the words the characters say", "the names of the acts"], "Stage directions tell actors how to move, speak or feel."],
      ["lines", "What do character tags show?", "", ["which character is speaking", "how much a ticket costs", "where the play takes place", "when the play ends"], "A character tag is the label before a line of dialogue."],
      ["parts", "What is an act?", "", ["a chapter in a play that contains more than one scene", "one line of dialogue", "a person in the play", "a note about the costumes"], "Acts are the large parts of a play. Each one contains scenes."],
      ["parts", "What is a scene?", "", ["the action that takes place in a single setting", "the whole play from start to finish", "the list of actors", "a label before a line of dialogue"], "A scene happens in one setting."],
      ["lines", EL, "**SALMA:** Who left the gate open?", ["character tag", "stage direction", "dialogue", "setting"], "SALMA: is the label that shows who is speaking."],
      ["lines", EL, "SALMA: **Who left the gate open?**", ["dialogue", "character tag", "stage direction", "scene"], "These are the words that Salma says."],
      ["lines", EL, "SALMA: **(running to the gate)** Who left this open?", ["stage direction", "dialogue", "character tag", "narrator"], "The words in parentheses tell the actor what to do."]
    ]),
    ...rows("medium", [
      ["parts", EL, "**A crowded train station, early morning.**", ["setting", "dialogue", "character tag", "cast of characters"], "The line gives the place (a train station) and the time (early morning)."],
      ["people", EL, "**ADAM, a baker**\n**LAILA, his daughter**\n**MR. NABIL, a customer**", ["cast of characters", "dialogue", "stage directions", "acts"], "This is a list of the characters in the play."],
      ["people", EL, "**NARRATOR: Three years passed, and the village forgot the promise.**", ["narrator’s line", "stage direction", "setting", "cast of characters"], "The narrator is telling the audience what happened."],
      ["parts", "Which part of a play is most like a chapter in a book?", "", ["an act", "a character tag", "a stage direction", "the cast"], "An act is a large part of the play, as a chapter is a large part of a book."],
      ["parts", "Which list goes from the largest part to the smallest?", "", ["play, act, scene, line of dialogue", "scene, act, play, line of dialogue", "act, play, line of dialogue, scene", "line of dialogue, scene, act, play"], "A play contains acts, an act contains scenes, and a scene contains lines."],
      ["parts", "The action moves from a kitchen to a beach. What will the playwright most likely begin?", "", ["a new scene", "a new cast", "a new script", "a new title"], "A scene takes place in a single setting. A new place usually needs a new scene."],
      ["lines", "Which words should the actor NOT say aloud?", "HASSAN: (sitting down slowly) I waited all day.", ["sitting down slowly", "I waited", "all day", "I waited all day"], "The words in parentheses are a stage direction. The actor does them but does not say them."],
      ["lines", "Which stage direction best fits this line?", "MONA: (___) Shh! The baby is asleep.", ["whispering", "shouting", "singing loudly", "laughing wildly"], "Shh and a sleeping baby show that Mona is speaking quietly."],
      ["lines", "Which stage direction best fits this line?", "KARIM: (___) My leg! I cannot stand up!", ["falling to the ground", "dancing", "opening an umbrella", "yawning"], "Karim is hurt and cannot stand, so falling fits."],
      ["lines", "Which line is written correctly for a script?", "", ["NOUR: (waving) Over here!", "“Over here!” said Nour, waving.", "Nour waved and said over here.", "(Over here!) NOUR: waving"], "A script uses a character tag, then a stage direction in parentheses, then the dialogue."],
      ["people", "Who are the audience?", "", ["the people who watch the play", "the characters in the play", "the people who wrote the script", "the actors behind the curtain"], "The audience watches the performance. It is not part of the cast."],
      ["people", "Which sentence would a narrator most likely say?", "", ["Many years ago, a young king ruled this land.", "(Exits left.)", "Act 3, Scene 2", "Give me back my crown!"], "The narrator tells the audience about events. The last choice sounds like a character."],
      ["read", FX.trim() + " Where does the scene take place?", KITE, ["on a rooftop", "in a school", "on a boat", "inside a tower"], "The first line gives the setting: a rooftop in Cairo."],
      ["read", FX.trim() + " When does the scene take place?", KITE, ["late afternoon", "early morning", "midnight", "noon"], "The setting line says late afternoon."],
      ["read", FX.trim() + " Which character points at the kite?", KITE, ["Lina", "Omar", "the narrator", "both Lina and Omar"], "The stage direction (pointing up) comes after the tag LINA."],
      ["read", FX.trim() + " What does Omar think caused the problem?", KITE, ["The string was too short.", "The tower was too tall.", "The wind was too weak.", "Lina was too slow."], "Omar’s dialogue says, “I told you the string was too short.”"],
      ["read", FX.trim() + " Who tells the audience that the weather is changing?", KITE, ["the narrator", "Lina", "Omar", "the stage directions"], "NARRATOR: The wind grew stronger, and the sky turned gray."]
    ]),
    ...rows("hard", [
      ["read", FX.trim() + " What do Lina’s last line and stage direction show about her?", KITE, ["She is brave and acts quickly.", "She is bored.", "She is afraid of the box.", "She agrees with Omar."], "She climbs onto a box at once and says that she will get the kite herself."],
      ["read", FX.trim() + " Which part of the play does this scene belong to?", SHOP, ["the second act", "the first act", "the final scene of Act 1", "the cast of characters"], "The heading says Act 2, Scene 1."],
      ["read", FX.trim() + " How should the actor playing Mr. Farid say his first line?", SHOP, ["very quietly", "with a loud laugh", "while singing", "in an angry shout"], "The stage direction says (whispering)."],
      ["read", FX.trim() + " Which event does the audience learn from stage directions, not from dialogue?", SHOP, ["The clocks stop and the lights go out.", "Hana asks why.", "Mr. Farid warns Hana.", "Hana wants to know what will happen."], "The clocks stopping is written in parentheses and performed on stage. Nobody says it."],
      ["read", FX.trim() + " What mood do the setting and stage directions create?", SHOP, ["mysterious", "cheerful", "sleepy", "silly"], "Midnight, whispering, stopped clocks and sudden darkness make the scene mysterious."],
      ["read", FX.trim() + " What does Mr. Farid mean by “That will happen”?", SHOP, ["The clocks stop when someone touches the gold one.", "Hana will buy a clock.", "The shop will open at midnight.", "The narrator will speak."], "He answers Hana’s question by pointing to what has just happened."],
      ["lines", "What would be missing if all character tags were removed from a script?", "", ["a way to know who says each line", "the words the characters say", "the time and place", "the number of acts"], "The dialogue would still be there, but readers would not know who speaks."],
      ["lines", "What would be missing if all stage directions were removed from a script?", "", ["information about how actors move and speak", "the characters’ words", "the names of the characters", "the title of the play"], "Stage directions tell actors what to do. The dialogue would remain."],
      ["lines", "How would this story sentence look in a script?", "“I found it!” cried Tamer, holding up the key.", ["TAMER: (holding up the key) I found it!", "TAMER: Holding up the key, I found it!", "(TAMER) holding up the key: I found it!", "NARRATOR: (I found it!) Tamer"], "The speaker becomes a tag, the action becomes a stage direction, and the quotation marks disappear."],
      ["lines", "How would this script line look in a story?", "GRANDMA: (smiling) Dinner is ready.", ["“Dinner is ready,” said Grandma, smiling.", "Grandma: Dinner is ready (smiling).", "“Smiling, dinner is ready,” said Grandma.", "(Grandma) “said dinner is ready.”"], "In a story, dialogue goes in quotation marks and the action becomes part of the sentence."],
      ["lines", "What is wrong with this script line?", "(frowning) That is my chair!", ["It has no character tag.", "It has no dialogue.", "It has no stage direction.", "It has too many characters."], "We can read the action and the words, but we do not know who is speaking."],
      ["parts", "A play has two acts. Act 1 has three scenes, and Act 2 has two scenes. How many scenes are in the play?", "", ["five", "two", "three", "six"], "Three scenes and two scenes make five scenes."],
      ["parts", "Which change would most likely need a new scene?", "", ["The next morning, the family is on a ship.", "Sara stands up.", "Ali speaks more loudly.", "Dad answers the question."], "Both the time and the place change, so the setting is new."],
      ["people", "What is the difference between a character and an actor?", "", ["A character is a person in the story; an actor plays that person.", "An actor is a person in the story; a character watches it.", "A character writes the play; an actor reads it.", "There is no difference."], "The cast of characters is portrayed by actors."],
      ["people", "Why might a playwright use a narrator?", "", ["to explain events that are not shown on stage", "to tell the actors where to stand", "to label each line of dialogue", "to divide the play into acts"], "A narrator can tell the audience about time passing or events that they do not see."],
      ["parts", "Which statement is true for both a play and a story?", "", ["It has characters, a setting and events.", "It is divided into acts.", "It uses character tags.", "It needs a stage."], "Plays and stories share these elements. Acts, tags and a stage belong to plays."],
      ["lines", "What can the audience understand from the stage direction?", "YARA: (hiding the broken cup behind her back) Nothing happened, Mom.", ["Yara is not telling the truth.", "Yara is making tea.", "Yara is not in the room.", "Yara is speaking to the audience."], "Her words say that nothing happened, but the action shows that she is hiding something."],
      ["lines", "Which change to the stage direction would make the line sound unfriendly?", "SAMI: (hugging his cousin) So, you are back.", ["(turning away and folding his arms)", "(smiling warmly)", "(waving both hands happily)", "(running to open the door)"], "The dialogue stays the same, but turning away shows that Sami is not pleased."],
      ["people", "You want to know how many characters are in a play before you read it. Where should you look?", "", ["the cast of characters", "the last line of dialogue", "the stage directions in Act 2", "the setting of Scene 1"], "The cast of characters lists every character and is usually at the beginning of the script."],
      ["parts", EL, "**Scene 3. A cave by the sea, during a storm.**\nCAPTAIN: Bring the lamp closer.", ["scene heading and setting", "dialogue and character tag", "cast of characters", "stage direction and dialogue"], "The line numbers the scene and gives its place and time."]
    ])
  ]
};
R.splice(R.findIndex(g => g.id === "rl1") + 1, 0, drama);

/* ---------- Text Structure ---------- */
const TS = ["comparison/contrast", "cause/effect", "sequential/logical order", "problem/solution"];
const ts = (n, s, ex) => ["kinds", "Which text structure does this passage use?", s, [TS[n], ...TS.filter((_, i) => i !== n)], ex];
const fits = (s, o, ex) => ["signals", "Which transition best completes the passage?", s, o, ex];
R.find(g => g.id === "rt1").qs.push(
  ...rows("easy", [
    ts(2, "First, fold the paper in half. Then cut along the line. Last, open it to see the star.", "First, then and last put the steps in time order."),
    ts(0, "Tea and coffee are both served hot, but coffee is usually stronger.", "Both shows how they are alike. But shows how they are different."),
    ts(1, "The ice melted because someone left the freezer door open.", "Because connects what happened to why it happened."),
    ts(3, "Birds kept eating the seeds. The gardener’s solution was to cover the soil with a net.", "The passage states a problem and gives its solution."),
    ["purpose", "A diagram shows two circles that overlap. The middle is labeled “alike.” Which structure does it show?", "", TS, "The overlap shows what is alike, and the outer parts show what is different."],
    ["purpose", "A diagram shows three boxes labeled “first,” “next” and “last.” Which structure does it show?", "", [TS[2], TS[0], TS[1], TS[3]], "First, next and last show time order."]
  ]),
  ...rows("medium", [
    ts(1, "A cold wind blew all night, so the orange trees lost their flowers.", "So connects the cause (the cold wind) to the effect (the lost flowers)."),
    ts(2, "Before dawn, the bakers mix the dough. After an hour, they shape the loaves. Finally, the bread goes into the oven.", "Before, after and finally show the order of events."),
    ts(3, "Many library books were being lost. The librarian proposed a card system, and now almost every book comes back.", "Lost books are the problem. The card system is the solution."),
    ts(0, "Frogs and toads are both amphibians. However, frogs have smooth skin and toads have bumpy skin.", "Both shows a likeness and however shows a difference."),
    fits("The road was icy. ___, drivers slowed down.", ["As a result", "However", "Before", "For example"], "Slowing down is an effect of the icy road."),
    fits("Bicycles and motorcycles ___ have two wheels.", ["both", "finally", "because", "as a result"], "Both shows how two things are alike."),
    fits("Beat the eggs. ___, pour them into the hot pan.", ["Next", "However", "Because", "In light of"], "Next shows the following step."),
    fits("Students were hungry by ten o’clock. ___ this problem, the school added a morning break.", ["In light of", "Finally", "Both", "Before"], "In light of introduces a solution based on the problem."),
    ["purpose", "An author wants to explain why the dinosaurs disappeared. Which structure fits best?", "", [TS[1], TS[0], TS[2], TS[3]], "Explaining why something happened needs cause/effect."],
    ["purpose", "An author wants to explain how to build a birdhouse. Which structure fits best?", "", [TS[2], TS[0], TS[1], TS[3]], "Building instructions follow steps in order."]
  ]),
  ...rows("hard", [
    ts(3, "Beaches in the town were covered in plastic bottles. Volunteers suggested placing a recycling bin at every entrance. Within a month, the sand was clean.", "A difficulty is described, someone suggests an answer, and it works."),
    ts(1, "Bees carry pollen from flower to flower. When bee numbers fall, fewer flowers are pollinated, so farmers harvest less fruit.", "Each event leads to the next one: fewer bees, less pollination, less fruit."),
    ts(0, "A novel can take weeks to read, but a short story can be finished in one evening. Both can stay in your mind for years.", "But shows a difference and both shows a likeness."),
    ts(2, "Most importantly, save people before property. Next, call for help. Only then should you try to rescue your belongings.", "The passage gives actions in order of importance."),
    ts(1, "In order to stay warm, penguins stand close together. The birds in the middle lose less heat.", "In order to explains why the penguins stand together."),
    ts(0, "The old theater had wooden seats and no heating. The new one is warm and has soft chairs, but it has lost the charm of the first.", "The passage describes how two theaters are different."),
    ["kinds", "Which sentence would turn this passage into problem/solution?", "The village school had no electricity after sunset.", ["Engineers proposed solar lamps, and evening classes began.", "The village also had a market and a clinic.", "The town school, however, had electricity all day.", "First, the teacher rang the bell."], "The first sentence gives a problem. The added sentence gives a solution that worked."],
    ["kinds", "Which sentence would turn this passage into comparison/contrast?", "A crocodile has a wide, powerful jaw.", ["An alligator is similar, but its snout is rounder.", "As a result, few animals attack it.", "Next, it slides into the water.", "The solution is to stay away from the river."], "The added sentence says how two animals are alike and different."],
    ["signals", "Why is the word “then” a clue in this passage?", "The seed swells. Then a root pushes down into the soil.", ["It shows the order of events.", "It shows a difference.", "It shows a problem.", "It shows an opinion."], "Then tells the reader what happens next, so the structure is sequential."],
    ["kinds", "What is the effect in this passage?", "Because the museum offered free entry, the number of visitors doubled.", ["The number of visitors doubled.", "The museum offered free entry.", "The museum closed early.", "The visitors paid more."], "Because introduces the cause (free entry). The effect is what happened."],
    ["kinds", "What is the solution in this passage?", "Elephants were walking through the farms at night. Farmers planted a fence of chili peppers, which elephants avoid.", ["planting a fence of chili peppers", "elephants walking through the farms", "farming at night", "feeding the elephants"], "The elephants are the problem. The chili fence keeps them away."],
    ["purpose", "Which title most likely belongs to a comparison/contrast article?", "", ["City Life and Country Life: Which Is for You?", "How to Paint a Wall in Five Steps", "Why Volcanoes Erupt", "Saving the Last Sea Turtles"], "The title names two ways of life to compare. The others suggest steps, causes and a problem to solve."]
  ])
);

/* ---------- Opinion Essay: teacher's pages 3.2, 3.5 and 3.7 ---------- */
const w3 = W.find(g => g.id === "w3");
w3.tags.context = "Context clues";
w3.tags.washing = "Jason’s essay: The Washing Machine";
const at = t => w3.learn.slides.findIndex(s => s.t === t);
w3.learn.slides.splice(at("Focus statement and prompt") + 1, 0, { t: "Context clues",
  rules: ["Use the words around a new word to work out its meaning.", "The two words below come from the book Toilets, Toasters, and Telephones by Susan Goldman Rubin."],
  table: { head: ["Word", "Clue", "Meaning"], rows: [["prosperous", "The colonists moved from simple one-room cabins to grand houses.", "successful and rich"], ["flush", "The sink, cabinets and stove had the same height and depth and formed one unit.", "level with something, with no gap"]] } });
w3.learn.slides.splice(at("Final outline model"), 0, { t: "Jason’s brainstorming notes",
  rules: ["Topic: Washing machines are the most important invention in my life.", "His own life: Jason and his dad do about six loads of laundry each week.", "A book: The first washing machine was a rock in a stream. All laundry was done by hand, and it could take pioneer women up to a week.", "His own experience: He puts the clothes in a machine and pushes some buttons. A load takes 30 minutes."] });
w3.learn.slides.splice(at("Final outline model") + 1, 0, { t: "Student model: The Washing Machine",
  rules: ["Jason Robinson’s essay is called “The Washing Machine: History’s Greatest Invention.” This table shows what each paragraph does."],
  table: { head: ["Paragraph", "What Jason does"], rows: [
    ["1. Introduction and claim", "He mentions a book and his family’s six loads a week. His claim: the washing machine is the greatest invention because it makes a difficult job easy and fast."],
    ["2. Reason 1: labor", "In the past, people hauled and heated water, scrubbed and wrung clothes by hand. Jason tried it in a bathtub and was exhausted halfway through."],
    ["3. Reason 2: time", "A load took him at least two hours by hand. A machine takes thirty minutes."],
    ["4. Counterclaim and rebuttal", "His sister Bree says the dishwasher is better. Jason disagrees: by hand the dishes take about 45 minutes, but the dishwasher needs 20 minutes to rinse and load and another hour to run."],
    ["5. Conclusion and call to action", "Technology makes life easier, cleaner and safer. He asks readers to think about how much we owe to the washing machine."]] } });
w3.qs.push(
  ...rows("easy", [
    ["washing", "What is the topic of Jason’s essay?", "", ["the washing machine", "the dishwasher", "the telephone", "the compass"], "His title is “The Washing Machine: History’s Greatest Invention.”"],
    ["washing", "Who does the laundry in Jason’s family?", "", ["Jason and his dad", "Bree", "his grandmother", "a washerwoman"], "Jason writes that laundry is a job for him and his dad."],
    ["washing", "What are Jason’s two main reasons?", "", ["It saves labor and it saves time.", "It is cheap and it is quiet.", "It is small and it is new.", "It saves water and it looks nice."], "His outline lists labor as reason 1 and time as reason 2."],
    ["washing", "What was the first washing machine, according to Jason’s notes?", "", ["a rock in a stream", "a bathtub", "a wooden box", "a bucket on a fire"], "He learned this from the book Toilets, Toasters, and Telephones."]
  ]),
  ...rows("medium", [
    ["context", "What does “prosperous” mean?", "At first the family lived in a small hut. As they became more **prosperous**, they built a house with ten rooms.", ["rich and successful", "tired and weak", "old and wise", "angry"], "Moving from a hut to a large house shows that the family had more money."],
    ["context", "What does “flush” mean here?", "Push the drawer in until it is **flush** with the cabinet, with no edge sticking out.", ["level with", "far from", "red like", "heavier than"], "With no edge sticking out shows that the two surfaces are level."],
    ["washing", "How did Jason test what washing by hand was like?", "", ["He washed a load of clothes in a bathtub.", "He interviewed a washerwoman.", "He washed clothes in a river.", "He watched a film about it."], "He did an experiment at home, but he did not have to haul or heat water."],
    ["washing", "Who gives the counterclaim in Jason’s essay?", "", ["his sister Bree", "his dad", "Susan Goldman Rubin", "a pioneer woman"], "Bree believes that the dishwasher is a better invention."],
    ["washing", "How does Jason rebut the claim that the dishwasher is better?", "", ["He shows that it takes longer than washing dishes by hand.", "He says that it is too expensive.", "He says that nobody owns one.", "He says that it breaks the plates."], "He compares about 45 minutes by hand with 20 minutes of loading and another hour of running."],
    ["washing", "Which paragraph gives Jason’s claim?", "", ["paragraph 1", "paragraph 2", "paragraph 4", "paragraph 5"], "The claim is in the introduction."],
    ["washing", "What does Jason ask readers to do at the end?", "", ["think about how much we owe to the washing machine", "buy a new dishwasher", "wash clothes by hand", "read his sister’s essay"], "This is his call to action."],
    ["context", "Which clue helps you understand “arduous”?", "Laundry was **arduous** work. People carried heavy buckets, scrubbed for hours and felt sore for days.", ["carried heavy buckets and felt sore", "Laundry was", "People", "for days"], "The heavy, painful work shows that arduous means very difficult and tiring."]
  ]),
  ...rows("hard", [
    ["washing", "Which kind of evidence is Jason’s bathtub experiment?", "", ["personal experience", "a quotation from an expert", "a counterclaim", "a definition"], "He tried the work himself, so the evidence comes from his own experience."],
    ["washing", "Why does Jason include the time that a dishwasher needs?", "", ["to support his rebuttal", "to support Bree’s opinion", "to state his claim", "to define a new word"], "The numbers show why the counterclaim is wrong."],
    ["evidence", "Claim: The washing machine saves labor. Which evidence is irrelevant?", "", ["Many washing machines are white.", "People once hauled water from wells.", "Clothes had to be scrubbed on washboards.", "Water had to be heated over a fire."], "The color of the machine does not show that it saves work."],
    ["evidence", "Which evidence best supports the reason “it saves time”?", "", ["Two hours by hand becomes thirty minutes in a machine.", "Jason’s shoulders ached for days.", "The machine has hot, cold and warm settings.", "Laundry is not a chore that Jason enjoys."], "Only the first choice compares amounts of time."],
    ["argument", "Which part of an argument is this sentence?", "My brother says that phones are more useful than bicycles.", ["counterclaim", "claim", "rebuttal", "conclusion"], "In an essay in favor of bicycles, this is the argument against the claim. The writer reports what someone else thinks."],
    ["argument", "Which sentence is the best rebuttal?", "Claim: Our school needs a garden.\nCounterclaim: Some say that a garden costs too much.", ["Parents have offered free seeds and tools, so the cost would be small.", "Gardens are green.", "Our school needs a garden.", "Some people do not like vegetables."], "A rebuttal gives a reason why the counterclaim is wrong. This one answers the point about cost."],
    ["context", "What does “humble” mean here?", "We rarely notice the **humble** spoon, yet we use it at every meal.", ["simple and ordinary", "expensive", "dangerous", "broken"], "We rarely notice shows that a spoon is an ordinary object."],
    ["argument", "Which sentence is the best call to action?", "", ["Speak to your class today and vote for a school garden.", "Gardens have plants.", "Some people think gardens are untidy.", "In this essay, I will write about gardens."], "A call to action asks readers to do something."]
  ])
);

/* ---------- 2.5 Demonstrative, indefinite and other kinds of pronouns (teacher's minilesson 2.5.1–2.5.5 and its answer key) ---------- */
const KIND = "What kind of pronoun is the bold word?", FIND = "Which word is the pronoun?";
const PAIR = { demonstrative: "indefinite", indefinite: "demonstrative", relative: "interrogative", interrogative: "relative", reflexive: "intensive", intensive: "reflexive" };
const PT = { demonstrative: "point", indefinite: "point", relative: "rel", interrogative: "rel", reflexive: "self", intensive: "self" };
const kd = (s, k, ex) => [PT[k], KIND, s, [k, PAIR[k]], ex];
const kr = (s, k, others, ex) => ["review", KIND, s, [k, ...others.split("|")], ex];
const FB = "Choose the correct word to complete the sentence.";
const G = window.GRAMMAR;
const p25 = {
  id: "p25", code: "2.5", grade: "Grade 6", unit: "Nouns and pronouns",
  title: "Demonstrative and indefinite pronouns",
  tags: { point: "Demonstrative and indefinite pronouns", rel: "Relative and interrogative pronouns", self: "Reflexive and intensive pronouns", review: "Review kinds of pronouns", consistent: "Correct number, person and case" },
  learn: { intro: "There are many kinds of pronouns. Look at the job the pronoun does in the sentence.",
    slides: [
      { t: "Demonstrative and indefinite pronouns", rules: ["A demonstrative pronoun points out a specific person, place, or thing: this, that, these, those.", "An indefinite pronoun stands for someone or something that is not specific: all, another, any, each, everyone, someone, none."],
        ex: ["[[That|demonstrative pronoun]] is my favorite fact about France.", "[[Everyone|indefinite pronoun]] should give a presentation."] },
      { t: "This, that, these or those?", rules: ["Use this and that for one. Use these and those for more than one."],
        table: { head: ["", "Near", "Far"], rows: [["One", "this", "that"], ["More than one", "these", "those"]] } },
      { t: "Relative and interrogative pronouns", rules: ["A relative pronoun introduces an adjective clause: that, which, who, whom, whose.", "An interrogative pronoun asks a question and often begins the question: who, whom, what, which, whose."],
        ex: ["The friend [[who|relative pronoun]] [[came over yesterday|describes the friend]] left a note.", "[[Which|interrogative pronoun]] did you find?"] },
      { t: "Reflexive pronouns", rules: ["myself, ourselves, yourself, yourselves, himself, herself, itself, themselves", "A reflexive pronoun refers to the subject in the sentence. It cannot be removed without changing the sentence’s meaning.", "It agrees with the subject in number and person."],
        ex: ["He trained [[himself|reflexive pronoun]] to wake up early on the trip."] },
      { t: "Intensive pronouns", rules: ["Intensive pronouns are the same words, but they have a different purpose: they give a noun or pronoun extra emphasis.", "Test: take the word out. If the meaning stays nearly the same, the pronoun is intensive."],
        ex: ["We [[ourselves|intensive pronoun]] prefer not to buy that book."] },
      { t: "Review: kinds of pronouns", rules: [], table: { head: ["Kind", "What it does", "Example"], rows: [
        ["demonstrative", "points out a specific person, place, or thing", "That is my warmest coat."],
        ["indefinite", "is not specific", "Someone should start first."],
        ["interrogative", "asks a question", "Which will you buy?"],
        ["relative", "introduces an adjective clause", "The hat that is woven is nice."],
        ["reflexive", "refers to the subject in the sentence", "She told herself that the race could be won."],
        ["intensive", "gives a noun or pronoun extra emphasis", "We ourselves will do the job."]] } },
      { t: "Review: consistent number and person", rules: ["A pronoun must match the number and person of the noun it refers to."],
        compare: [["Shift in number", "A person moved in next door but I have not met them yet.\nWe enjoyed seeing the new puppies, but it looked frightened."], ["Consistent", "A person moved in next door but I have not met him or her yet.\nWe enjoyed seeing the new puppies, but they looked frightened."]] },
      { t: "Review: correct case", rules: ["A pronoun or possessive adjective must be in the correct case: subjective, objective, or possessive."],
        table: { head: ["Case", "Singular", "Plural", "Example"], rows: [
          ["Subjective pronouns", "I, you, she, he, it", "we, you, they", "She is at the office."],
          ["Objective pronouns", "me, you, her, him, it", "us, you, them", "Please give it to me."],
          ["Possessive adjectives", "my, your, her, his, its", "our, your, their", "Your book is at Ana’s house."],
          ["Possessive pronouns", "mine, yours, hers, his, its", "ours, yours, theirs", "The book is mine."]] } },
      { t: "Connect to writing", rules: ["You can add variety to your writing by using different kinds of pronouns."],
        compare: [["Without pronouns", "Raul loves to prepare food. Raul made a fruit salad for the picnic."], ["With pronouns", "Raul, who loves to prepare food, made a fruit salad for the picnic."]] }
    ] },
  qs: [
    ...rows("easy", [
      ["point", FIND, "Does anyone want to start the presentations?", ["anyone", "want", "start", "presentations"], "Anyone does not name a specific person. It is an indefinite pronoun."],
      ["point", FIND, "Someone needs to volunteer.", ["Someone", "needs", "to", "volunteer"], "Someone is an indefinite pronoun. We do not know which person."],
      ["point", FIND, "That was the question to answer.", ["That", "was", "question", "answer"], "That is a demonstrative pronoun. It points out a specific question."],
      ["point", FIND, "Those will be helpful points to remember.", ["Those", "helpful", "points", "remember"], "Those is a demonstrative pronoun. It points out specific points."],
      kd("**This** is a good point.", "demonstrative", "This points out a specific thing."),
      kd("**Each** will take a turn.", "indefinite", "Each does not name a specific person."),
      kd("**These** are all excellent research papers.", "demonstrative", "These points out specific papers."),
      kd("I will write **something** from each presentation on the board.", "indefinite", "Something does not say exactly what will be written."),
      kd("**Who** is the clear winner?", "interrogative", "Who begins a question."),
      kd("**Which** is the tastiest?", "interrogative", "Which asks a question."),
      kd("Farmers **who** are at the market can answer questions.", "relative", "Who begins the clause who are at the market, which describes the farmers."),
      ["point", "Which words are demonstrative pronouns?", "", ["this, that, these, those", "who, whom, whose, which", "myself, himself, itself", "all, any, each, none"], "These four words point out specific people, places or things."],
      ["self", FB, "The cat washed ___ on the sofa.", ["itself", "themselves", "herselves", "ourself"], "The cat is one animal, so use itself. Herselves and ourself are not standard words."]
    ]),
    ...rows("medium", [
      kd("The directions **that** show the way home are here.", "relative", "That begins the clause that show the way home, which describes the directions."),
      kd("The seed **that** will grow the best plants is identified in the booklet.", "relative", "That will grow the best plants describes the seed."),
      kd("The trial notes **which** are on the desk are the notes for today.", "relative", "Which are on the desk describes the notes."),
      kd("Did the travelers go to the remote location by **themselves**?", "reflexive", "Themselves refers to the subject, travelers, and is needed after by."),
      kd("The company president **herself** strolled through these gardens.", "intensive", "Take out herself: The company president strolled through these gardens. The meaning stays the same."),
      kd("He presented **himself** to the leader of the country.", "reflexive", "Without himself, we would not know whom he presented."),
      kd("We found **ourselves** at our favorite park.", "reflexive", "Ourselves refers to the subject, we, and cannot be removed."),
      kd("I **myself** would prefer to stay home.", "intensive", "Take out myself and the sentence still means the same."),
      kd("Is the car able to steer **itself**?", "reflexive", "Itself refers to the subject, the car, and is needed after steer."),
      kr("**Some** will finish before the bell rings.", "indefinite", "demonstrative|relative|reflexive", "Some does not say exactly who will finish."),
      kr("She **herself** was shocked.", "intensive", "reflexive|relative|indefinite", "Herself adds emphasis to she and can be removed."),
      kr("The teacher **who** teaches my favorite class gave me advice.", "relative", "interrogative|demonstrative|intensive", "Who teaches my favorite class describes the teacher."),
      kr("**This** is the scarf I lost.", "demonstrative", "indefinite|relative|interrogative", "This points out a specific scarf."),
      kr("**Which** is yours?", "interrogative", "relative|demonstrative|indefinite", "Which asks a question."),
      kr("They gave **themselves** a break.", "reflexive", "intensive|indefinite|relative", "Themselves refers to the subject, they, and cannot be removed."),
      ["point", FB, "Look at the stars far above us! ___ are millions of kilometers away.", ["Those", "This", "That", "These"], "Stars is plural and they are far away, so use those."],
      ["point", FB, "Hold out your hand and take ___. It is the key to the shed.", ["this", "these", "those", "them"], "One key that is near needs this."],
      ["rel", FB, "The boy ___ won the prize is my neighbor.", ["who", "which", "whose", "what"], "Who is used for people and begins the clause who won the prize."],
      ["rel", FB, "The girl ___ bag was lost spoke to the guard.", ["whose", "who", "whom", "which"], "The bag belongs to the girl, so use whose."],
      ["self", FB, "Omar and Ali built the shelter by ___.", ["themselves", "himself", "ourselves", "theirselves"], "Omar and Ali is plural and third person, so use themselves. Theirselves is not a standard word."],
      ["self", FB, "Boys, please help ___ to some juice.", ["yourselves", "yourself", "themselves", "ourselves"], "The speaker is talking to more than one boy, so use yourselves."],
      ["consistent", "Identify the pronoun and correct the error.", "Them are the best desserts.", ["Change Them to They.", "Change Them to Their.", "Change Them to Theirs.", "The sentence is correct."], "The pronoun is the subject, so it needs the subjective case: they."]
    ]),
    ...rows("hard", [
      kr("The mayor opened the library **himself**.", "intensive", "reflexive|relative|demonstrative", "Take out himself: The mayor opened the library. It only adds emphasis."),
      kr("The bird saw **itself** in the mirror.", "reflexive", "intensive|indefinite|interrogative", "Itself refers to the subject, the bird. Without it, we would not know what the bird saw."),
      kr("The bridge **that** crosses the canal is closed.", "relative", "demonstrative|interrogative|indefinite", "That crosses the canal describes the bridge. That does not point something out here."),
      kr("Is **that** the bridge you told me about?", "demonstrative", "interrogative|relative|indefinite", "That points out a specific bridge. The sentence is a question, but that is not the question word."),
      kr("I invited ten friends, but **none** could come.", "indefinite", "demonstrative|relative|intensive", "None is an indefinite pronoun that means not one of them."),
      kr("**Whom** did you meet at the airport?", "interrogative", "relative|indefinite|reflexive", "Whom asks a question."),
      kr("The author **whom** we met signed my book.", "relative", "interrogative|demonstrative|intensive", "Whom we met describes the author."),
      kr("This cup is cracked. Please bring me **another**.", "indefinite", "demonstrative|relative|reflexive", "Another does not name a specific cup."),
      ["review", "Which sentence contains an intensive pronoun?", "", ["The queen herself baked the bread.", "The queen looked at herself.", "The queen bought herself a horse.", "The queen talked to herself."], "Only the first sentence keeps its meaning when herself is removed."],
      ["review", "Which sentence contains a reflexive pronoun?", "", ["Nada taught herself to swim.", "Nada herself wrote the song.", "I spoke to Nada herself.", "Nada painted the wall herself."], "Herself is the person Nada taught, so it is needed. In the other sentences, it only adds emphasis."],
      ["review", "In which sentence is “that” a demonstrative pronoun?", "", ["That is a brave idea.", "The idea that won was brave.", "The boat that sank was old.", "I know the song that you like."], "In the first sentence, that points something out. In the others, it begins an adjective clause."],
      ["review", "In which sentence is “who” a relative pronoun?", "", ["The nurse who helped me was kind.", "Who helped you?", "Who is the nurse?", "Who left the door open?"], "Who helped me describes the nurse. The other sentences are questions."],
      ["review", "Which sentence contains both a demonstrative and an indefinite pronoun?", "", ["This belongs to someone.", "Who took these?", "She made this herself.", "Everyone enjoyed the show."], "This is demonstrative and someone is indefinite."],
      ["rel", "Which sentence correctly joins the two sentences?", "Hoda fixes clocks. Hoda lives next door.", ["Hoda, who lives next door, fixes clocks.", "Hoda, which lives next door, fixes clocks.", "Hoda, whose lives next door, fixes clocks.", "Hoda, whom lives next door, fixes clocks."], "Who is used for a person and is the subject of lives."],
      ["rel", "Which words are the adjective clause?", "The tree that fell last night blocked the road.", ["that fell last night", "The tree", "blocked the road", "last night blocked"], "The clause begins with the relative pronoun that and describes the tree."],
      ["self", FB, "My sister and I painted the room ___.", ["ourselves", "ourself", "myself", "themselves"], "My sister and I means we, so use ourselves."],
      ["self", FB, "The guests served ___ while Mona and I washed the dishes.", ["themselves", "ourselves", "herself", "theirselves"], "The guests served the food to the guests, so use themselves."],
      ["self", "Which sentence is correct?", "", ["Karim gave the tickets to Dina and me.", "Karim gave the tickets to Dina and myself.", "Karim gave the tickets to Dina and I.", "Myself gave the tickets to Dina."], "A reflexive pronoun must refer to the subject. The subject is Karim, so use the object pronoun me."],
      ["consistent", "Which sentence keeps the same number?", "", ["We enjoyed seeing the new puppies, but they looked frightened.", "We enjoyed seeing the new puppies, but it looked frightened.", "We enjoyed seeing the new puppy, but they looked frightened.", "We enjoyed seeing the new puppies, but he looked frightened."], "Puppies is plural, so it needs they."],
      ["consistent", FB, "The lamps were cheap, but ___ broke after a week.", ["they", "it", "them", "he"], "Lamps is plural, and the pronoun is the subject of broke, so use they."],
      ["consistent", "Which pronoun case is the bold word?", "The address is **hers**.", ["possessive pronoun", "possessive adjective", "subjective pronoun", "objective pronoun"], "Hers shows ownership and stands alone, with no noun after it."],
      ["consistent", "Which pronoun case is the bold word?", "Gram’s thoughts are with **you**.", ["objective pronoun", "subjective pronoun", "possessive pronoun", "possessive adjective"], "You comes after the preposition with, so it is in the objective case."],
      ["consistent", FB, "Please save a seat for ___ and Samir.", ["me", "I", "my", "myself"], "For is a preposition, so use the objective case, me. Cover and Samir to check: a seat for me."],
      ["consistent", "Which pronoun should replace the bold word?", "The students studied planets. Then every student gave a talk about **planets**.", ["them", "it", "they", "these ones"], "Planets is plural and comes after about, so use the objective pronoun them."]
    ])
  ]
};
G.splice(G.findIndex(g => g.id === "p24") + 1, 0, p25);
window.CHEATS.p25 = { big: "What JOB does the pronoun do?", cards: [
  ["sign", "Demonstrative", "Points out something specific.", ["this", "that", "these", "those"]],
  ["detective", "Indefinite", "Not specific. We do not know who or what.", ["someone", "anyone", "each", "all", "none"]],
  ["chain", "Relative", "Begins a clause that describes a noun.", ["who", "whom", "whose", "which", "that"]],
  ["clue", "Interrogative", "Asks a question.", ["who", "whom", "whose", "which", "what"]],
  ["selfie", "Reflexive", "Points back to the subject. You NEED it."],
  ["megaphone", "Intensive", "Adds emphasis. You can REMOVE it."]],
  sticker: "cover", tip: "Cover the -self word. Same meaning? Intensive!" };

/* ---------- Quick Review sheet ---------- */
window.CHEATS.rd1 = { big: "A play is a story performed on a stage.", cards: [
  ["characters", "Cast of characters", "All the characters. Actors play them."],
  ["place", "Setting", "The time and place."],
  ["stairs", "Act and scene", "An act has more than one scene. A scene has one setting."],
  ["megaphone", "Dialogue", "The words the characters SAY."],
  ["sign", "Character tag", "Shows WHO is speaking."],
  ["pointback", "Stage directions", "Tell the actors what to DO."],
  ["book", "Script and narrator", "Script = the text. Narrator = tells what happens."]],
  tip: "Words in (parentheses)? Do them. Do not say them!" };
})();
