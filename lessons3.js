// Reading Skills, Grammar and Writing lessons from the teacher's anchor charts, minilessons and samples.
(function () {
const pk = (q, s, o, a, ex, tag, lv) => ({ t: "pick", q, s, o, a, ex, tag, lv });
const mc = (q, o, a, ex, tag, lv) => ({ t: "mc", q, o, a, ex, tag, lv });

/* ======================= READING SKILLS ======================= */

/* Author's purpose anchor chart → added to C.1 */
const c1 = (window.READSKILLS || []).find(x => x.id === "c1");
if (c1) {
  c1.learn.slides = [
    { t: "Author’s purpose", rules: ["An author’s purpose is his or her reason for writing a text. Knowing the purpose helps you recognize the author’s message."],
      table: { title: "If the author’s purpose is to…", head: ["Purpose", "then the author wants…"], rows: [["Persuade", "readers to think or act in a certain way."], ["Inform", "to share information about a topic."], ["Entertain", "readers to enjoy a story."]] } },
    { t: "How can you figure out the author’s purpose?", rules: ["FIRST… think about the genre.", "THEN… ask questions about what you read and find answers."],
      table: { title: "Anchor the skill: ask yourself", head: ["Question"], rows: [["Why did the author write this selection?"], ["What did the author want readers to learn?"]] } }
  ];
  c1.qs.push(
    mc("If the author’s purpose is to persuade, what does the author want?", ["readers to think or act in a certain way", "to share information about a topic", "readers to enjoy a story", "readers to learn new vocabulary"], 0, "A persuasive author wants to change what readers think or do.", "clues", "easy"),
    mc("If the author’s purpose is to inform, what does the author want?", ["readers to enjoy a story", "to share information about a topic", "readers to buy something", "readers to laugh"], 1, "An informative author shares information about a topic.", "inform", "easy"),
    mc("If the author’s purpose is to entertain, what does the author want?", ["readers to vote", "to share facts and dates", "readers to enjoy a story", "readers to follow steps"], 2, "An entertaining author wants readers to enjoy a story.", "entertain", "easy"),
    mc("What should you do FIRST to figure out the author’s purpose?", ["think about the genre", "count the paragraphs", "look up every word", "read the last line only"], 0, "First think about the genre, then ask questions about what you read.", "types", "medium"),
    mc("After thinking about the genre, what should you do THEN?", ["ask questions about what you read and find answers", "skip to the end", "copy the title", "guess quickly"], 0, "Then ask questions about what you read and find the answers.", "types", "medium"),
    mc("Which question best helps you determine the author’s purpose?", ["Why did the author write this selection?", "How many pages is it?", "What color is the cover?", "Who is the publisher?"], 0, "Asking why the author wrote the text points straight to the purpose.", "clues", "easy")
  );
}

const lit = {
  id: "rl1", code: "Literary elements", grade: "Grade 6", unit: "Fiction",
  title: "Literary elements",
  tags: { char: "Characters", setting: "Setting", plot: "Plot: conflict and resolution", events: "Events" },
  learn: { intro: "Literary elements are the pieces that make up a story.",
    slides: [
      { t: "Characters", rules: ["Characters are the people and animals in a story."], table: { title: "Learn about a character by asking", head: ["Question"], rows: [["What do they say and think?"], ["What do they do?"], ["What do other characters say and think about them?"]] } },
      { t: "Setting", rules: ["The setting is where and when the story takes place."], ex: ["On a hot [[afternoon|when]] in [[Aswan|where]], Salma sailed down the Nile."] },
      { t: "Plot", rules: ["Conflict: the main problem that the characters face.", "Resolution: how the conflict or problem is solved."], ex: ["[[Omar’s model volcano collapsed the night before the science fair.|conflict]]", "[[He rebuilt it with his sister and it worked perfectly.|resolution]]"] },
      { t: "Events", rules: ["Events are the things that happen in a story.", "Authors include events to change a character, to affect the mood, and to build the plot."] }
    ] },
  qs: [
    mc("What are literary elements?", ["the pieces that make up a story", "the pictures in a book", "the chapter titles", "the author’s name and date"], 0, "Literary elements are the pieces that make up a story.", "plot", "easy"),
    mc("What are characters?", ["the people and animals in a story", "where the story happens", "the main problem", "the title of the story"], 0, "Characters are the people and animals in a story.", "char", "easy"),
    mc("What is the setting of a story?", ["where and when the story takes place", "the main problem", "the people in the story", "how the problem is solved"], 0, "The setting tells where and when the story happens.", "setting", "easy"),
    mc("What is the conflict in a story?", ["the main problem that the characters face", "how the problem is solved", "where the story happens", "the last sentence"], 0, "The conflict is the main problem the characters face.", "plot", "easy"),
    mc("What is the resolution of a story?", ["how the conflict or problem is solved", "the first event", "the main character", "the time of day"], 0, "The resolution is how the problem is solved.", "plot", "easy"),
    mc("According to the chart, authors include events to change a character, to affect the mood and to…", ["build the plot", "name the setting", "list the characters", "end the chapter"], 0, "Events change characters, affect the mood and build the plot.", "events", "medium"),
    mc("Which question helps you learn about a character?", ["What do they say and think?", "What year was the book printed?", "How long is the story?", "Who drew the pictures?"], 0, "What a character says and thinks shows what they are like.", "char", "easy"),
    pk("What is the setting?", "Early one morning at the busy Khan el-Khalili market in Cairo, Youssef searched for a gift for his mother.", ["early morning at a market in Cairo", "Youssef", "a gift for his mother", "searching for a gift"], 0, "Early morning is when, and the Cairo market is where.", "setting", "easy"),
    pk("Who is the main character?", "Early one morning at the busy Khan el-Khalili market in Cairo, Youssef searched for a gift for his mother.", ["Youssef", "his mother", "the market", "Cairo"], 0, "Youssef is the person the story follows.", "char", "easy"),
    pk("What is the conflict?", "Laila wanted to join the school choir, but she was too shy to sing in front of anyone.", ["Laila is too shy to sing in front of others", "Laila joins the choir", "the school has a choir", "Laila likes music"], 0, "The main problem is Laila’s shyness.", "plot", "medium"),
    pk("What is the resolution?", "Laila was too shy to sing for the choir. She practised every night in front of her grandmother. On the day of the audition, she sang clearly and won a place in the choir.", ["Laila sang clearly at the audition and joined the choir", "Laila was too shy", "Laila’s grandmother listened", "the audition was in the hall"], 0, "The problem is solved when Laila sings well and joins the choir.", "plot", "medium"),
    pk("What does this event mainly do?", "Suddenly, the lights went out and thunder shook the windows of the old house.", ["affects the mood", "introduces a new character", "solves the problem", "tells the reader the time"], 0, "The darkness and thunder make the mood tense and scary.", "events", "medium"),
    pk("What does this event mainly do?", "After losing the race, Karim stopped blaming others and began training every morning.", ["changes a character", "describes the setting", "names the conflict", "ends the story"], 0, "Karim changes how he acts after this event.", "events", "hard"),
    pk("What does this event mainly do?", "Just as the team reached the bridge, they saw that it had collapsed into the river.", ["builds the plot", "describes a character’s looks", "gives the date", "introduces the author"], 0, "The collapsed bridge creates a new problem, which builds the plot.", "events", "hard"),
    pk("What do the character’s actions show about her?", "Nour gave her lunch to a classmate who had forgotten his, even though she was hungry.", ["She is kind and generous.", "She is lazy.", "She is forgetful.", "She is rude."], 0, "Her action of sharing shows kindness.", "char", "medium"),
    pk("What do other characters’ words show about Sami?", "“Ask Sami,” said the teacher. “He always knows how to fix the computers.”", ["Sami is good with computers.", "Sami is new at school.", "Sami is the teacher.", "Sami is often late."], 0, "What others say about a character tells us about him.", "char", "medium"),
    pk("Which part of the setting does the bold phrase tell?", "The story takes place **in the year 1920**.", ["when", "where", "who", "why"], 0, "A year tells when the story happens.", "setting", "easy"),
    pk("Which part of the setting does the bold phrase tell?", "The friends camped **beside a quiet oasis in the Western Desert**.", ["where", "when", "who", "why"], 0, "An oasis in the desert tells where the story happens.", "setting", "easy"),
    mc("Which is an example of a conflict?", ["A storm traps a family on an island.", "The family lives in Alexandria.", "The story is told in spring.", "The father is tall."], 0, "Being trapped is a problem the characters must face.", "plot", "medium"),
    mc("In which order do these usually appear in a plot?", ["conflict, then resolution", "resolution, then conflict", "resolution only", "setting, then title"], 0, "A problem appears first and is solved later.", "plot", "medium")
  ]
};

const pov = {
  id: "rp1", code: "Point of view", grade: "Grade 6", unit: "Nonfiction",
  title: "Point of view in nonfiction",
  tags: { person: "First or third person", features: "Text features", purpose: "Author’s purpose" },
  learn: { intro: "To understand a nonfiction text, notice who is telling it, what the author includes, and why the author wrote it.",
    slides: [
      { t: "Is the author writing in first or third person?", rules: ["First person uses the personal pronouns I and me.", "Third person uses the personal pronouns he, she and they."], ex: ["[[I|first person]] visited the pyramids, and the guide showed [[me|first person]] a hidden tomb.", "[[She|third person]] studied the pyramids, and [[they|third person]] amazed her."] },
      { t: "Does the author include…", rules: ["opinions with supporting evidence?", "facts from other sources?", "definitions or explanations?", "images with captions?", "illustrations?", "diagrams, graphs, or charts?", "insets or sidebars?"] },
      { t: "What is the author’s purpose?", rules: ["to persuade", "to inform", "to entertain"] }
    ] },
  qs: [
    mc("Which pronouns show that an author is writing in first person?", ["I and me", "he and she", "they and them", "it and its"], 0, "I and me are first-person pronouns.", "person", "easy"),
    mc("Which pronouns show that an author is writing in third person?", ["he, she and they", "I and me", "we and us", "my and mine"], 0, "He, she and they are third-person pronouns.", "person", "easy"),
    pk("Is this text written in first or third person?", "I spent a week at a turtle rescue center, and I learned how volunteers care for injured turtles.", ["first person", "third person"], 0, "The author uses I, so it is first person.", "person", "easy"),
    pk("Is this text written in first or third person?", "Marine biologists study turtles. They tag each turtle so they can track where it swims.", ["first person", "third person"], 1, "The author uses they, so it is third person.", "person", "easy"),
    pk("Is this text written in first or third person?", "When Magdi Yacoub was young, he decided to become a heart surgeon.", ["first person", "third person"], 1, "The author uses he, so it is third person.", "person", "easy"),
    pk("Is this text written in first or third person?", "My grandmother taught me to bake bread in her village kitchen.", ["first person", "third person"], 0, "My and me show the author is telling their own experience.", "person", "medium"),
    pk("Is this text written in first or third person?", "Scientists believe the Sahara was once green. Their studies of ancient lakes support this idea.", ["first person", "third person"], 1, "The author writes about scientists using their, so it is third person.", "person", "medium"),
    pk("Which word signals the point of view?", "She became the first woman in her town to become an engineer.", ["She", "first", "town", "engineer"], 0, "She is a third-person pronoun.", "person", "medium"),
    mc("Words under a photo that explain it are called a…", ["caption", "glossary", "sidebar", "graph"], 0, "A caption explains an image.", "features", "easy"),
    mc("A small box beside the main text that gives extra information is a…", ["sidebar or inset", "caption", "title", "paragraph"], 0, "Sidebars and insets add extra information beside the main text.", "features", "medium"),
    mc("A labelled drawing that shows the parts of a volcano is a…", ["diagram", "caption", "opinion", "sidebar"], 0, "A diagram shows the parts of something with labels.", "features", "easy"),
    mc("Which feature would best show how temperatures changed over ten years?", ["a graph", "an illustration", "a caption", "a definition"], 0, "Graphs show changes in numbers over time.", "features", "medium"),
    pk("What does the author include here?", "Solar panels are the best choice for schools because they cut electricity bills in half, according to a 2023 study.", ["an opinion with supporting evidence", "a caption", "a diagram", "a sidebar"], 0, "The best choice is an opinion, and the study is the evidence.", "features", "hard"),
    pk("What does the author include here?", "A delta is the land that forms where a river spreads out and meets the sea.", ["a definition or explanation", "an opinion", "a caption", "a chart"], 0, "The sentence explains what a delta is.", "features", "medium"),
    pk("What does the author include here?", "According to the World Health Organization, children should be active for at least one hour a day.", ["a fact from another source", "an illustration", "an opinion without evidence", "a sidebar"], 0, "The fact comes from another source, the World Health Organization.", "features", "hard"),
    mc("What are the three main purposes an author can have?", ["to persuade, to inform, to entertain", "to read, to write, to spell", "to start, to middle, to end", "to ask, to answer, to guess"], 0, "Authors write to persuade, inform or entertain.", "purpose", "easy"),
    pk("What is the author’s purpose?", "Every family should plant a tree this year. Trees cool our streets and clean our air. Plant one today!", ["to persuade", "to inform", "to entertain"], 0, "Should and Plant one today try to make readers act.", "purpose", "easy"),
    pk("What is the author’s purpose?", "The Aswan High Dam was completed in 1970. It controls flooding and produces electricity.", ["to inform", "to persuade", "to entertain"], 0, "The text gives facts.", "purpose", "easy"),
    pk("What is the author’s purpose?", "I tried to cook dinner for my family, but the rice turned into glue and the cat ran away with the fish!", ["to entertain", "to inform", "to persuade"], 0, "The funny personal story is meant to amuse readers.", "purpose", "medium")
  ]
};

const mon = {
  id: "rm1", code: "Monitor and clarify", grade: "Grade 6", unit: "Reading strategies",
  title: "Monitor and clarify",
  tags: { ask: "Checking your understanding", word: "When you don’t understand a word", section: "When a section is confusing" },
  learn: { intro: "Good readers check their understanding as they read and fix problems when they get stuck.",
    slides: [
      { t: "Ask: Do I understand what I just read?", rules: ["Yes → keep reading!", "No → choose a strategy to clarify."] },
      { t: "When you don’t understand a word…", rules: ["Decode it again.", "Look for context clues.", "Replace it with another word.", "Look it up in a dictionary or glossary."] },
      { t: "When a section of text is confusing…", rules: ["Make notes about what confuses you.", "Think about what you know.", "Reread and look for details you might have missed.", "Look at images and text features."] }
    ] },
  qs: [
    mc("What question should you ask yourself to monitor your reading?", ["Do I understand what I just read?", "How many pages are left?", "Who wrote this book?", "Is the font big enough?"], 0, "Monitoring means checking whether you understand.", "ask", "easy"),
    mc("If you do understand what you just read, what should you do?", ["keep reading", "stop reading", "start the book again", "close the book"], 0, "If you understand, keep reading.", "ask", "easy"),
    mc("If you don’t understand what you just read, what should you do?", ["use a strategy to clarify", "skip the rest of the book", "pretend you understand", "read faster"], 0, "When you don’t understand, use a strategy to clarify.", "ask", "easy"),
    pk("You don’t know the word arid. Which strategy uses the words around it?", "The arid desert received almost no rain all year.", ["look for context clues", "look at the cover", "make notes about the chapter", "read the next book"], 0, "Context clues are the words and sentences around an unknown word.", "word", "medium"),
    pk("Use the context clues. What does arid most likely mean?", "The arid desert received almost no rain all year.", ["very dry", "very cold", "very crowded", "very green"], 0, "Almost no rain tells you arid means very dry.", "word", "medium"),
    pk("Use the context clues. What does exhausted most likely mean?", "After running the marathon, Ali was so exhausted that he slept for twelve hours.", ["very tired", "very happy", "very fast", "very hungry"], 0, "Sleeping for twelve hours after a marathon shows he was very tired.", "word", "medium"),
    pk("Replace the bold word with another word that makes sense.", "The museum guide was **enthusiastic** about the mummies and spoke with great excitement.", ["excited", "bored", "angry", "sleepy"], 0, "Great excitement tells you enthusiastic means excited.", "word", "hard"),
    mc("You sound out a long word slowly, part by part. Which strategy is this?", ["decode it again", "look at images", "make notes", "think about what you know"], 0, "Decoding means sounding out and reading the word again carefully.", "word", "easy"),
    mc("Context clues did not help with a word. What can you do next?", ["look it up in a dictionary or glossary", "skip the whole page", "stop reading", "guess any word"], 0, "A dictionary or glossary gives the exact meaning.", "word", "easy"),
    mc("Where in a nonfiction book can you find meanings of key words?", ["the glossary", "the cover", "the page numbers", "the title"], 0, "A glossary lists important words and their meanings.", "word", "easy"),
    mc("A paragraph about the water cycle confuses you. Which strategy could help most?", ["look at the diagram and its labels", "skip the paragraph", "read only the title", "count the sentences"], 0, "Images and text features like diagrams can explain a confusing section.", "section", "medium"),
    mc("You are confused by a section. What does “reread” help you do?", ["find details you might have missed", "finish the book faster", "learn new spelling rules", "choose a new book"], 0, "Rereading helps you notice details you missed.", "section", "easy"),
    mc("You write “Why did the river change course?” in the margin. Which strategy is this?", ["make notes about what confuses you", "decode it again", "look it up in a dictionary", "keep reading"], 0, "Writing down your questions is making notes about what confuses you.", "section", "medium"),
    mc("A text mentions the Nile flooding. You remember learning that the Nile used to flood every summer. Which strategy are you using?", ["think about what you know", "look at images", "decode it again", "use a glossary"], 0, "Connecting to what you already know helps you understand.", "section", "medium"),
    mc("Which strategy is for a confusing section, not a single word?", ["reread and look for details you might have missed", "decode it again", "replace it with another word", "look it up in a dictionary"], 0, "The other strategies are for single unknown words.", "section", "hard"),
    mc("Which strategy is for a single unknown word?", ["replace it with another word", "make notes about what confuses you", "think about what you know", "look at images and text features"], 0, "Replacing a word with a synonym tests whether you understand it.", "word", "hard")
  ]
};

const fig = {
  id: "rf1", code: "Figurative language", grade: "Grade 6", unit: "Fiction",
  title: "Figurative language",
  tags: { types: "Kinds of figurative language", meaning: "Meaning and connotation" },
  learn: { intro: "Figurative language creates a special effect or feeling or makes a point.",
    slides: [
      { t: "Connotations", rules: ["Connotations are the implied meanings of words that go beyond a literal definition.", "Which sounds more fun: a trudge or a stroll through the snow?"] },
      { t: "Metaphor and simile", rules: ["Metaphor: a comparison of two things by saying one thing is another thing.", "Simile: a comparison of two things using “like” or “as”."], ex: ["The sun is [[a bright gem|metaphor]] in the sky.", "Her eyes are [[as green as emeralds|simile]]."] },
      { t: "Personification and imagery", rules: ["Personification: gives human qualities or characteristics to an animal or object.", "Imagery: language that appeals to our five senses."], ex: ["The little bird [[sang a sweet song|personification]].", "My shoes [[crunched across the new frosting of snow|imagery]] in my yard."] },
      { t: "Idiom and onomatopoeia", rules: ["Idiom: an expression that means something different from the meaning of its individual words.", "Onomatopoeia: a word that imitates the sound of what it describes."], ex: ["[[Break a leg!|idiom]] = Good luck!", "[[CRACK!|onomatopoeia]] [[POP!|onomatopoeia]] [[RING!|onomatopoeia]] [[BOOM!|onomatopoeia]]"] }
    ] },
  qs: [
    mc("What does figurative language do?", ["creates a special effect or feeling or makes a point", "lists facts and dates", "gives step-by-step instructions", "names the characters"], 0, "Figurative language creates an effect or feeling, or makes a point.", "meaning", "easy"),
    mc("What are connotations?", ["the implied meanings of words beyond their literal definition", "the dictionary spelling of words", "words that sound alike", "the opposite of a word"], 0, "Connotations are the feelings or ideas a word suggests.", "meaning", "medium"),
    mc("Which sounds more fun?", ["a stroll through the snow", "a trudge through the snow"], 0, "Stroll suggests a relaxed, pleasant walk; trudge suggests a tiring one.", "meaning", "easy"),
    mc("Which word has the most positive connotation?", ["curious", "nosy", "snooping", "prying"], 0, "Curious sounds positive; the others suggest being rude.", "meaning", "hard"),
    ...[
      ["The sun is a bright gem in the sky.", 0], ["Her eyes are as green as emeralds.", 1], ["The little bird sang a sweet song.", 2], ["My shoes crunched across the new frosting of snow in my yard.", 3], ["Break a leg!", 4], ["The balloon went POP!", 5],
      ["The classroom was a zoo after the bell rang.", 0], ["Omar runs as fast as a cheetah.", 1], ["The old door groaned as it opened.", 2], ["The smell of warm bread and cardamom filled the kitchen.", 3], ["It’s raining cats and dogs.", 4], ["The bees buzzed around the flowers.", 5],
      ["The wind whispered through the palm trees.", 2], ["Her voice was like honey.", 1], ["Time is a thief.", 0], ["He let the cat out of the bag about the surprise party.", 4], ["Sizzle went the onions in the pan.", 5], ["The icy water stung my toes, and the salty air filled my nose.", 3]
    ].map(([s, a], i) => pk("Which kind of figurative language is used?", s, ["metaphor", "simile", "personification", "imagery", "idiom", "onomatopoeia"].slice(0), a, ["A metaphor says one thing is another, with no like or as.", "A simile compares using like or as.", "Personification gives human qualities to an animal or object.", "Imagery appeals to the senses.", "An idiom means something different from its words.", "Onomatopoeia imitates a sound."][a], "types", i < 6 ? "easy" : i < 12 ? "medium" : "hard")),
    mc("What does the idiom “Break a leg!” mean?", ["Good luck!", "Be careful!", "Run fast!", "Go to the doctor!"], 0, "Break a leg is said to performers to wish them good luck.", "meaning", "easy"),
    pk("What does the idiom mean?", "Don’t worry about the test; it will be a piece of cake.", ["very easy", "very long", "delicious", "about baking"], 0, "A piece of cake means very easy.", "meaning", "medium"),
    mc("What is the difference between a simile and a metaphor?", ["a simile uses like or as; a metaphor does not", "a metaphor uses like or as; a simile does not", "a simile is about sounds", "they are exactly the same"], 0, "Both compare, but only a simile uses like or as.", "types", "medium")
  ]
};
fig.qs.forEach(q => { if (q.o && q.o.length === 6) { /* keep four options: answer plus three others */ const ans = q.o[q.a]; const others = q.o.filter(x => x !== ans); const pick3 = [others[(q.s.length) % 5], others[(q.s.length + 2) % 5], others[(q.s.length + 4) % 5]]; q.o = [ans, ...pick3]; q.a = 0; } });

const ts = {
  id: "rt1", code: "Text structure", grade: "Grade 6", unit: "Nonfiction",
  title: "Text structure",
  tags: { kinds: "Kinds of text structure", signals: "Transition words", purpose: "Purpose of each structure" },
  learn: { intro: "Text structure is how an author organizes information. Each structure has its own purpose and transition words.",
    slides: [
      { t: "Comparison/Contrast", rules: ["Purpose: to describe how things are alike and different."], table: { head: ["Transition words"], rows: [["but, both, however, and"]] } },
      { t: "Cause/Effect", rules: ["Purpose: to explain what happened and why it happened."], table: { head: ["Transition words"], rows: [["because, so, in order to, as a result"]] } },
      { t: "Sequential/Logical order", rules: ["Purpose: to explain events in time order or order of importance."], table: { head: ["Transition words"], rows: [["before, first, next, then, last, after, finally, most importantly"]] } },
      { t: "Problem/Solution", rules: ["Purpose: to show a problem and how it is solved."], table: { head: ["Transition words"], rows: [["problem, solution, in light of, propose, suggest"]] } }
    ] },
  qs: (() => {
    const K = ["comparison/contrast", "cause/effect", "sequential/logical order", "problem/solution"];
    const P = (s, a, lv) => pk("Which text structure does this passage use?", s, K, a, ["The passage shows how things are alike and different.", "The passage explains what happened and why.", "The passage gives steps or events in order.", "The passage shows a problem and how it is solved."][a], "kinds", lv);
    return [
      P("Both camels and horses can carry people. However, camels can go much longer without water.", 0, "easy"),
      P("Because the Aswan High Dam was built, the Nile no longer floods every summer.", 1, "easy"),
      P("First, wash the lentils. Next, boil them with onion. Finally, blend the soup until smooth.", 2, "easy"),
      P("Our school had too much plastic waste. The students proposed a solution: reusable water bottles for everyone.", 3, "easy"),
      P("Cairo and Alexandria are both large cities, but Alexandria is on the coast.", 0, "medium"),
      P("Heavy rain fell for three days. As a result, the streets flooded.", 1, "medium"),
      P("Before the race, Mona stretched. Then she ran two laps. After the race, she drank water.", 2, "medium"),
      P("The village had no clean water. In light of this, engineers suggested digging a deep well.", 3, "medium"),
      P("Owls and hawks both hunt small animals. Owls hunt at night, however, while hawks hunt during the day.", 0, "hard"),
      P("The farmers planted trees in order to stop the sand from blowing onto their fields.", 1, "hard"),
      P("Most importantly, check that the stove is off. Next, lock the door. Last, turn off the lights.", 2, "hard"),
      P("Traffic jams made students late every day. The problem was solved when the school changed its start time.", 3, "hard"),
      mc("Which transition words signal comparison/contrast?", ["but, both, however", "because, so, as a result", "first, next, finally", "problem, solution, propose"], 0, "But, both and however show how things are alike or different.", "signals", "easy"),
      mc("Which transition words signal cause/effect?", ["because, so, as a result", "but, both, however", "first, next, last", "propose, suggest, solution"], 0, "These words connect a cause with its effect.", "signals", "easy"),
      mc("Which transition words signal sequential/logical order?", ["before, first, next, then", "because, so", "both, however", "problem, solution"], 0, "These words show order.", "signals", "easy"),
      mc("Which transition words signal problem/solution?", ["problem, solution, propose, suggest", "first, next, then", "both, but, however", "because, so"], 0, "These words name a problem and suggest how to solve it.", "signals", "easy"),
      pk("Which word in the sentence signals cause/effect?", "The bridge was closed, so we took the ferry.", ["so", "bridge", "closed", "ferry"], 0, "So introduces the effect of the bridge closing.", "signals", "medium"),
      pk("Which word in the sentence signals comparison/contrast?", "Lions live in groups; however, tigers usually live alone.", ["however", "groups", "live", "alone"], 0, "However shows a difference.", "signals", "medium"),
      mc("What is the purpose of a comparison/contrast structure?", ["to describe how things are alike and different", "to explain what happened and why", "to explain events in time order", "to show a problem and how it is solved"], 0, "Comparison/contrast shows likenesses and differences.", "purpose", "easy"),
      mc("What is the purpose of a cause/effect structure?", ["to explain what happened and why it happened", "to show how things are alike", "to list steps", "to tell a joke"], 0, "Cause/effect explains why something happened.", "purpose", "easy"),
      mc("What is the purpose of a sequential/logical order structure?", ["to explain events in time order or order of importance", "to compare two things", "to show a problem", "to give opinions"], 0, "Sequential order puts events or ideas in order.", "purpose", "easy"),
      mc("What is the purpose of a problem/solution structure?", ["to show a problem and how it is solved", "to compare two things", "to explain steps in a recipe", "to describe a setting"], 0, "Problem/solution names a problem and its solution.", "purpose", "easy")
    ];
  })()
};

window.READSKILLS = (window.READSKILLS || []).concat([lit, fig, pov, ts, mon]);

/* ======================= GRAMMAR: Appositives ======================= */
const AP = "Which words are the appositive?";
const NN = "Which noun does the appositive identify or explain?";
const app = {
  id: "g213", code: "2.1", grade: "Grade 6", unit: "Nouns and pronouns",
  title: "Nouns with appositives",
  tags: { find: "Finding the appositive", noun: "The noun it explains", commas: "Commas with appositives" },
  learn: { intro: "An appositive gives more information about a noun right next to it.",
    slides: [
      { t: "Nouns with appositives", rules: ["An appositive is a word or group of words that follows a noun and identifies or explains the noun.", "Appositives are usually set off from the rest of the sentence by commas."],
        ex: ["Bandit, [[my black cat|appositive]], has a loud purr.", "Franny, [[my aunt|appositive]], gave the cat to me for my birthday."] },
      { t: "Remember the commas", rules: ["Put one comma before the appositive.", "Put another comma after it, unless the sentence ends there."], compare: [["Incorrect", "Bandit my black cat has a loud purr."], ["Correct", "Bandit, my black cat, has a loud purr."]] }
    ] },
  qs: [
    pk(AP, "At the kennel, I walked Fred, a little dog with a big bark.", ["a little dog with a big bark", "At the kennel", "I walked Fred", "a big bark"], 0, "A little dog with a big bark explains who Fred is.", "find", "easy"),
    pk(AP, "He belonged to Charlie, a professor who studies animal behavior.", ["a professor who studies animal behavior", "He belonged to Charlie", "animal behavior", "who studies"], 0, "The words after Charlie explain who he is.", "find", "easy"),
    pk(AP, "Fred and I walked all the way to Happy Tails Place, a dog park where dogs can play together.", ["a dog park where dogs can play together", "Fred and I", "all the way", "Happy Tails Place"], 0, "The words after Happy Tails Place explain what it is.", "find", "medium"),
    pk(AP, "I ran into Marie, my best friend, as our dogs sniffed each other.", ["my best friend", "I ran into Marie", "as our dogs sniffed", "each other"], 0, "My best friend explains who Marie is.", "find", "easy"),
    pk(AP, "Marie, who was about to leave, told me to watch for the big dog that jumps.", ["who was about to leave", "told me to watch", "the big dog that jumps", "Marie"], 0, "The words set off by commas after Marie give more information about her.", "find", "medium"),
    pk(AP, "Just then, the big dog, who was named Caesar, raced toward us.", ["who was named Caesar", "Just then", "raced toward us", "the big dog"], 0, "The words set off by commas after the big dog tell more about it.", "find", "medium"),
    pk(AP, "Bandit, my black cat, has a loud purr.", ["my black cat", "Bandit", "has a loud purr", "a loud purr"], 0, "My black cat explains who Bandit is.", "find", "easy"),
    pk(AP, "Franny, my aunt, gave the cat to me for my birthday.", ["my aunt", "Franny", "gave the cat to me", "my birthday"], 0, "My aunt explains who Franny is.", "find", "easy"),
    pk(NN, "At the kennel, I walked Fred, a little dog with a big bark.", ["Fred", "kennel", "bark", "I"], 0, "The appositive comes right after Fred and explains him.", "noun", "easy"),
    pk(NN, "He belonged to Charlie, a professor who studies animal behavior.", ["Charlie", "He", "behavior", "professor"], 0, "The appositive explains who Charlie is.", "noun", "medium"),
    pk(NN, "Fred and I walked all the way to Happy Tails Place, a dog park where dogs can play together.", ["Happy Tails Place", "Fred", "dogs", "way"], 0, "The appositive explains what Happy Tails Place is.", "noun", "medium"),
    pk(NN, "I ran into Marie, my best friend, as our dogs sniffed each other.", ["Marie", "dogs", "I", "friend"], 0, "My best friend tells who Marie is.", "noun", "easy"),
    pk(NN, "Bandit, my black cat, has a loud purr.", ["Bandit", "purr", "cat", "loud"], 0, "My black cat follows and explains Bandit.", "noun", "easy"),
    pk(NN, "Franny, my aunt, gave the cat to me for my birthday.", ["Franny", "cat", "birthday", "me"], 0, "My aunt follows and explains Franny.", "noun", "easy"),
    mc("Which sentence is punctuated correctly?", ["Bandit, my black cat, has a loud purr.", "Bandit my black cat has a loud purr.", "Bandit, my black cat has a loud purr.", "Bandit my black cat, has a loud purr."], 0, "An appositive in the middle of a sentence needs a comma before and after it.", "commas", "medium"),
    mc("Which sentence is punctuated correctly?", ["I ran into Marie, my best friend, at the park.", "I ran into Marie my best friend at the park.", "I ran into, Marie my best friend at the park.", "I ran into Marie my best friend, at the park."], 0, "Set off the appositive my best friend with commas.", "commas", "medium"),
    mc("Which sentence is punctuated correctly?", ["We visited Luxor, a city full of ancient temples.", "We visited Luxor a city full of ancient temples.", "We visited, Luxor a city full of ancient temples.", "We visited Luxor a city, full of ancient temples."], 0, "The appositive ends the sentence, so it needs only one comma before it.", "commas", "hard"),
    mc("Where do the commas go? “Mr. Samir our science teacher showed us a robot.”", ["after Samir and after teacher", "after Mr. and after us", "after showed only", "no commas are needed"], 0, "Our science teacher is the appositive, so commas go before and after it.", "commas", "hard"),
    mc("Which sentence contains an appositive?", ["My brother, a talented chef, cooked dinner.", "My brother cooked a delicious dinner.", "The dinner was ready at seven.", "We ate dinner together."], 0, "A talented chef follows and explains my brother.", "find", "medium"),
    mc("What does an appositive do?", ["identifies or explains a noun", "shows an action", "joins two sentences", "describes a verb"], 0, "An appositive identifies or explains the noun it follows.", "noun", "easy")
  ]
};
window.GRAMMAR = (window.GRAMMAR || []).concat([app]);

/* ======================= WRITING ======================= */
const ESSAY = [
  ["Introduction and claim", "Playing sports is very important for students. I believe that sports should be encouraged in schools because they help students stay healthy, learn teamwork, and develop confidence."],
  ["Reason 1 with evidence", "Playing sports helps students stay physically healthy. When students run, jump, and practice regularly, their bodies become stronger and more active. Sports also help prevent health problems by keeping students moving instead of sitting for long periods. A healthy body helps students feel better and focus more in school."],
  ["Reason 2 with evidence", "Sports also teach important social skills. When students play on a team, they learn how to work with others, follow rules, and respect teammates. These skills help students build friendships and learn responsibility. Working together in sports prepares students for group work in school and cooperation in real life."],
  ["Counterclaim and rebuttal", "Some people believe that playing sports takes too much time away from studying. They think students should focus only on schoolwork to succeed. However, sports actually help students manage their time better and reduce stress. Students who play sports often feel more relaxed and motivated, which can improve their academic performance."],
  ["Conclusion and call to action", "In conclusion, playing sports is important for students despite what some people may think. Sports help students stay healthy, learn teamwork, and build confidence while still allowing them to succeed in school. For these reasons, students should be encouraged to play sports regularly."]
];
const ARG = "Which part of an argument is this sentence?";
const PARTS = ["claim", "evidence", "counterclaim", "rebuttal", "conclusion"];
const part = (s, a, ex, lv) => pk(ARG, s, PARTS, a, ex, "argument", lv);
const TQ = "Which transition word fits best?";
const opinion = {
  id: "w3", code: "Opinion essay", grade: "Grade 6", unit: "Writing forms",
  title: "Opinion essay",
  tags: { argument: "Parts of an argument", essay: "The model essay", transitions: "Transition words", evidence: "Relevant evidence", revise: "Revising and editing" },
  learn: { intro: "An opinion essay states a claim and supports it with reasons and evidence, answers a counterclaim, and ends with a call to action.",
    slides: [
      { t: "Focus statement and prompt", rules: ["Focus statement: Inventions and other innovations in technology can lead to profound changes in our daily lives.", "THINK about all of the technology in your world and determine which invention or technological innovation is the most important to your daily life.", "WRITE an opinion essay arguing that the invention or innovation of your choice is the most important.", "Be sure to clearly state your opinion, support it with reasons, facts, and examples, and use persuasive language."] },
      { t: "Parts of an argument", rules: ["Claim: your main argument.", "Evidence: examples and ideas supporting the claim.", "Counterclaim: the argument against the claim.", "Rebuttal: reasons why the counterclaim is wrong.", "Conclusion: restates the claim and makes a call to action."],
        ex: ["[[Students should help plan the cafeteria menu.|claim]]", "[[They will learn about budgets and food choices.|evidence]]", "[[Some think that letting students help will take up class time.|counterclaim]]", "[[Students can help before or after school.|rebuttal]]", "[[Students helping to plan the cafeteria menu is a good idea.|conclusion]]"] },
      { t: "Set goals for writing", rules: ["an introduction that clearly states your claim", "a body with evidence that supports your claim", "acknowledgement and rebuttal of any counterclaims", "a conclusion that sums up your argument and makes a call to action", "correct spelling, capitalization, and punctuation"] },
      { t: "Final outline model", table: { head: ["Part", "Jason’s outline"], rows: [["Claim", "The washing machine is the most important invention in my daily life."], ["Reason 1", "The washing machine saves a lot of labor."], ["Reason 2", "The washing machine saves a lot of time."], ["Counterclaim/Rebuttal", "Some might say the dishwasher is more important, but the dishwasher does not save labor or time to the same degree as the washing machine."], ["Conclusion", "Life today is considerably easier because technology, especially the washing machine, saves us a lot of effort and time."]] }, rules: [] },
      { t: "Transition words for opinion writing", rules: ["Use transitions to guide your reader from one idea to the next."],
        table: { head: ["Use", "Transition words"], rows: [["State your opinion", "In my opinion · I believe that · From my point of view"], ["Add a reason", "Additionally · Moreover · Furthermore · In addition · Not only that, but also"], ["Give an example", "For example · For instance · Such as"], ["Show the other side", "However · On the other hand · Although · Even though · Some people believe…, but…"], ["Give a cause or result", "Because · Since · As a result · Therefore · Consequently"], ["Conclude", "In conclusion · To sum up · Overall · All in all · For these reasons"]] } },
      { t: "Sample essay: The Importance of Playing Sports", rules: [], paras: ESSAY },
      { t: "Using relevant evidence", rules: ["Claim: The compass was a revolutionary invention."], compare: [["Irrelevant evidence", "The compass was invented in China during the Qin Dynasty to make fortune-telling boards."], ["Relevant evidence", "The compass made it possible for early mariners and other explorers to determine in which direction they were traveling at any time of day."]] },
      { t: "Conferencing checklist", rules: ["Did the introduction present the writer’s claim and reasons clearly?", "Does the body of the essay discuss at least two reasons for the writer’s opinion?", "Are the reasons supported with details that are specific and relevant?", "Does the writer give a counterclaim and rebuttal?", "Does the conclusion restate the claim?", "Does the conclusion make a call to action?"] },
      { t: "Pronouns and antecedents", rules: ["The antecedent of a pronoun is the noun or nouns that the pronoun replaces.", "A pronoun must agree with its antecedent in number, gender, and case."],
        table: { head: ["Noun", "Number", "Gender", "Subject case", "Object case"], rows: [["Mary", "singular", "female", "she", "her"], ["John", "singular", "male", "he", "him"], ["John and Mary", "plural", "", "they", "them"], ["book", "singular", "neuter", "it", "it"], ["books", "plural", "neuter", "they", "them"]] } },
      { t: "Peer proofreading checklist", rules: ["pronoun-antecedent agreement", "capitalization of proper nouns, abbreviations, initials, acronyms, and organizations", "use of commas in complex sentences, transitions, and introductory elements", "correct end punctuation", "correct spelling"] }
    ] },
  qs: [
    mc("What is the claim in an argument?", ["your main argument", "the argument against your idea", "examples that support your idea", "a list of sources"], 0, "The claim is your main argument.", "argument", "easy"),
    mc("What is a counterclaim?", ["the argument against the claim", "your main argument", "the call to action", "a fact from a source"], 0, "A counterclaim is the other side’s argument.", "argument", "easy"),
    mc("What is a rebuttal?", ["reasons why the counterclaim is wrong", "the first sentence of an essay", "a list of facts", "the title"], 0, "A rebuttal answers the counterclaim.", "argument", "easy"),
    mc("What does a conclusion do in an argument?", ["restates the claim and makes a call to action", "introduces a new topic", "lists all sources", "gives the counterclaim"], 0, "The conclusion restates the claim and calls readers to act.", "argument", "easy"),
    part("Students should help plan the cafeteria menu.", 0, "It states the main argument.", "medium"),
    part("They will learn about budgets and food choices.", 1, "It supports the claim with a reason.", "medium"),
    part("Some think that letting students help will take up class time.", 2, "It gives the argument against the claim.", "medium"),
    part("Students can help before or after school.", 3, "It explains why the counterclaim is wrong.", "hard"),
    part("Students helping to plan the cafeteria menu is a good idea.", 4, "It restates the claim at the end.", "hard"),
    pk("Which sentence states the writer’s claim?", "The Importance of Playing Sports", ["I believe that sports should be encouraged in schools because they help students stay healthy, learn teamwork, and develop confidence.", "Playing sports helps students stay physically healthy.", "Some people believe that playing sports takes too much time away from studying.", "Sports also teach important social skills."], 0, "The claim in the introduction gives the opinion and the reasons.", "essay", "medium"),
    mc("In the sample essay, what is the first reason sports are important?", ["they help students stay physically healthy", "they take time away from studying", "they cost a lot of money", "they are fun to watch"], 0, "Paragraph 2 explains that sports keep students healthy.", "essay", "easy"),
    mc("In the sample essay, what is the second reason sports are important?", ["they teach important social skills", "they make students tired", "they replace schoolwork", "they help students sleep"], 0, "Paragraph 3 explains that sports teach teamwork and social skills.", "essay", "easy"),
    mc("Which sentence from the sample essay is the counterclaim?", ["Some people believe that playing sports takes too much time away from studying.", "However, sports actually help students manage their time better and reduce stress.", "Sports also teach important social skills.", "In conclusion, playing sports is important for students."], 0, "This sentence gives the opposing view.", "essay", "medium"),
    mc("Which sentence from the sample essay is the rebuttal?", ["However, sports actually help students manage their time better and reduce stress.", "They think students should focus only on schoolwork to succeed.", "Playing sports is very important for students.", "A healthy body helps students feel better."], 0, "This sentence answers the counterclaim.", "essay", "hard"),
    mc("Which sentence from the sample essay makes a call to action?", ["For these reasons, students should be encouraged to play sports regularly.", "Playing sports is very important for students.", "Sports also teach important social skills.", "They think students should focus only on schoolwork."], 0, "It tells readers what should be done.", "essay", "hard"),
    mc("Which transition does the sample essay use to begin the rebuttal?", ["However", "In conclusion", "Also", "Because"], 0, "However signals the turn from the counterclaim to the rebuttal.", "transitions", "medium"),
    pk(TQ, "___, I believe every school should have a garden.", ["In my opinion", "For instance", "Consequently", "To sum up"], 0, "In my opinion introduces the writer’s opinion.", "transitions", "easy"),
    pk(TQ, "Gardens teach science. ___, they give students fresh vegetables.", ["Furthermore", "For example", "Although", "In conclusion"], 0, "Furthermore adds another reason.", "transitions", "easy"),
    pk(TQ, "Students learn many skills. ___, they learn how seeds grow into plants.", ["For instance", "However", "In conclusion", "Even though"], 0, "For instance introduces an example.", "transitions", "easy"),
    pk(TQ, "Some people think gardens are messy. ___, a well-planned garden can be neat and beautiful.", ["On the other hand", "Moreover", "For example", "Because"], 0, "On the other hand shows the other side.", "transitions", "medium"),
    pk(TQ, "Students water the plants every day. ___, the vegetables grow quickly.", ["As a result", "For instance", "Although", "In my opinion"], 0, "As a result shows the effect of watering.", "transitions", "medium"),
    pk(TQ, "___, a school garden helps students learn, eat well and work together.", ["To sum up", "For example", "Although", "Such as"], 0, "To sum up begins a conclusion.", "transitions", "medium"),
    mc("Which transition words are used to conclude an essay?", ["In conclusion, Overall, All in all", "For example, Such as", "However, Although", "Moreover, Additionally"], 0, "These words signal the conclusion.", "transitions", "easy"),
    mc("Claim: The compass was a revolutionary invention. Which evidence is relevant?", ["The compass let explorers know which direction they were traveling at any time of day.", "The compass was first used to make fortune-telling boards.", "Compasses come in many colors.", "My uncle owns an old compass."], 0, "Only this evidence shows why the compass changed the world.", "evidence", "medium"),
    mc("Claim: The washing machine is the most important invention. Which evidence is relevant?", ["A machine washes a full load in thirty minutes; by hand it takes at least two hours.", "Washing machines are often white.", "My neighbor’s machine is very loud.", "Some machines play a song when they finish."], 0, "This evidence supports the claim that the machine saves time.", "evidence", "hard"),
    mc("In Jason’s outline, what is his counterclaim?", ["Some might say the dishwasher is more important.", "The washing machine saves a lot of labor.", "The washing machine saves a lot of time.", "Life today is considerably easier."], 0, "The dishwasher idea is the opposing view he answers.", "argument", "medium"),
    mc("Which pronoun correctly replaces John and Mary as an object?", ["them", "they", "him", "her"], 0, "John and Mary is plural; the object case is them.", "revise", "medium"),
    pk("Choose the pronoun that agrees with its antecedent.", "The book was so exciting that I finished ___ in one day.", ["it", "them", "him", "they"], 0, "Book is singular and neuter, so use it.", "revise", "easy"),
    mc("According to the conferencing checklist, how many reasons should the body discuss?", ["at least two", "exactly one", "none", "at least ten"], 0, "The checklist asks whether the body discusses at least two reasons.", "revise", "medium"),
    mc("Which is on the peer proofreading checklist?", ["pronoun-antecedent agreement", "the number of pages", "the font color", "the length of the title"], 0, "Pronoun-antecedent agreement is the first item on the checklist.", "revise", "easy")
  ]
};

const PT = "What type of pronoun is the bold word?";
const PTYPES = ["subject", "object", "possessive", "demonstrative", "indefinite", "relative", "interrogative", "reflexive"];
const ptype = (s, a, lv) => { const ans = PTYPES[a]; const others = PTYPES.filter(x => x !== ans); const o = [ans, others[(s.length) % 7], others[(s.length + 3) % 7], others[(s.length + 5) % 7]]; return pk(PT, s, o, 0, `This is a ${ans} pronoun.`, "revise", lv); };
const bio = {
  id: "w4", code: "Biography", grade: "Grade 6", unit: "Writing forms",
  title: "Biography",
  tags: { research: "Research plan and sources", elements: "Elements of a biography", model: "The model biography", style: "Word choice and wordiness", revise: "Revising and editing" },
  learn: { intro: "A biography is an informational text about one person’s life, built on research from reliable sources.",
    slides: [
      { t: "Steps in a research plan", rules: ["1. Identify your topic.", "2. Ask formal and informal questions about your topic.", "3. Identify and gather primary and secondary sources.", "4. Take notes using your sources.", "5. Use your notes to organize and write your research report.", "6. Cite your sources.", "7. Present your research report."] },
      { t: "Elements of a biography", rules: ["informational text", "tells the life of one person, who might be currently living or dead", "uses facts to illustrate points about the person", "uses information from reliable and credible sources", "shows the person in action and how the person affects others", "written so that the audience can relate to the person", "indicates how the author feels about the person, could be positive or negative"] },
      { t: "Focus statement and prompt", rules: ["Focus statement: Obstacles can make us stronger or beat us down.", "READ: It is better to confront obstacles than it is to ignore them.", "WRITE a biography about someone who has confronted obstacles and how these obstacles are part of the journey. Conduct research, provide facts and details, and explain why you are writing about this person.", "Use words and pronouns that advance your story, use facts and details that support your central idea, and organize your content clearly and logically."] },
      { t: "Set goals for writing", rules: ["an introduction that states the central idea about your topic", "a body with facts that answer your research questions", "content that is stated in your own words", "a conclusion that summarizes your topic", "a list of sources that are cited properly", "correct spelling, capitalization, and punctuation"] },
      { t: "Model biography: Jane Addams", rules: ["Each section of the model has a clear job."],
        table: { head: ["Section", "What it covers"], rows: [["Introduction", "Jane Addams was a social reformer and Nobel Peace Prize winner; the central idea is that she did not let obstacles stop her."], ["Early Years", "Born in Cedarville, Illinois, on September 6, 1860; her father taught her to help others and believed in educating women."], ["Obstacles", "Tuberculosis of the spine at age four, society’s expectations, and self-doubt; she faced each with determination."], ["Achievements", "Opened Hull House in Chicago for poor families, with one of the city’s first kindergartens; worked for workers’ rights, child labor laws, clean streets and peace."], ["Conclusion", "Received the Nobel Peace Prize in 1931 and stayed true to her principles despite criticism."], ["Bibliography", "A list of the books, articles and websites used."]] } },
      { t: "Word choice", rules: ["Choose precise, interesting words. Keep a list of words and alternates."], table: { head: ["Word or phrase", "Alternates"], rows: [["village", "town, city, hamlet, community"], ["nestled", "snuggled, huddled, settled, burrowed"], ["trip", "excursion, outing, journey, expedition"], ["poverty", "destitution, impoverishment"]] } },
      { t: "Plagiarize vs. paraphrase", rules: ["Original: Jane Addams was a social reformer and a Nobel Peace Prize winner.", "Plagiarized (only changing the order of words): Jane Addams was a Nobel Peace Prize winner and a social reformer.", "Plagiarized (only changing a few words): Jane Addams was a reformer and a Nobel Prize winner.", "Paraphrased: Jane Addams worked to change some societal ills, and she won a Nobel Prize for her commitment to peace."] },
      { t: "Evaluate your sources", rules: ["Is my source reliable? A reliable source is up to date and backs up all claims with evidence.", "Is my source credible? Credible sources are written by experts for widely known and well-respected publications.", "Is my source free of bias? An unbiased source presents information fairly and without prejudice.", "Does my source use solid reasoning? Solid reasoning uses logic and evidence. Faulty reasoning uses hyperbole, emotional appeal, or stereotypes."] },
      { t: "Relevant vs. nonrelevant information", rules: ["Relevant information is specific and important to the topic. It helps the reader understand the topic.", "Nonrelevant information may be interesting but does not help the reader understand the topic."], compare: [["Nonrelevant", "Jane drank hot tea while she read at 3:00 a.m."], ["Relevant", "Jane read classic literature and then had deep discussions with her father about the themes."]] },
      { t: "Wordiness", rules: ["Wordiness is using too many words, which makes your message less clear."], table: { head: ["Problem", "Wordy", "Revised"], rows: [["Too many qualifiers", "Most people usually think that all kittens are generally pretty playful.", "Most people think that kittens are playful."], ["Too many prepositional phrases", "The cat was under the bed in my bedroom at the top of the stairs.", "The cat was under the bed in my bedroom."], ["Overused, wordy phrases", "In the event that I am late, it is crucial that you start dinner without me.", "If I am late, you must start dinner without me."]] } },
      { t: "Say back", rules: ["Writers: read your work aloud two times, pausing in between. Use a loud voice, read slowly, and read with expression.", "Listeners: during the first read, just listen with full attention, still, quiet and respectful.", "During the second read, jot down: What do I like? What do I want to know more about?"] },
      { t: "Edit for passive voice", rules: ["In active voice, the subject does the action. In passive voice, the action is done to the subject."], compare: [["Passive voice", "A letter was written by Jane."], ["Active voice", "Jane wrote a letter."]] },
      { t: "Pronouns", rules: ["Pronouns take the place of nouns."], table: { head: ["Type", "Example"], rows: [["Subject", "Mary grabbed four toy apples. She cradled two in each hand."], ["Object", "At the signal, she juggled them for two minutes."], ["Possessive", "The judges asked to see her toy apples."], ["Demonstrative", "“Those are my toy apples.”"], ["Indefinite", "Everyone was happy Mary won the contest."], ["Relative", "The trophy, which was on the table, sparkled under the lights."], ["Interrogative", "Who was the most surprised?"], ["Reflexive", "Mary herself could not believe she won."]] } },
      { t: "Peer proofreading checklist", rules: ["Is there a name on the paper?", "Are there any pronouns used incorrectly?", "Do all sentences have correct subject-verb agreement?", "Do all sentences have proper punctuation?", "Are there any spelling errors?"] },
      { t: "Adding digital images", rules: ["1. Open your document and place the insertion point where you want the image.", "2. Click the Picture or Online Picture feature.", "3. Type a keyword, then scroll and select an image.", "4. Click Insert, then drag a corner to resize it.", "5. Use Wrap Text so text sits inline or wraps around the image.", "6. Give credit to your source."] }
    ] },
  qs: [
    mc("What is the first step in a research plan?", ["Identify your topic.", "Cite your sources.", "Take notes.", "Present your report."], 0, "You must choose a topic before anything else.", "research", "easy"),
    mc("Which step comes right after taking notes using your sources?", ["Use your notes to organize and write your report.", "Identify your topic.", "Present your report.", "Ask questions about your topic."], 0, "Step 4 is taking notes; step 5 is organizing and writing.", "research", "medium"),
    mc("What is the last step in the research plan?", ["Present your research report.", "Cite your sources.", "Gather sources.", "Identify your topic."], 0, "Presenting is step 7, the final step.", "research", "easy"),
    mc("A biography tells the life of…", ["one person", "a whole country", "an imaginary hero", "an animal species"], 0, "A biography tells the life of one real person.", "elements", "easy"),
    mc("A biography is which kind of text?", ["informational text", "a fairy tale", "a poem", "a play"], 0, "Biographies are informational texts based on facts.", "elements", "easy"),
    mc("Which is an element of a biography?", ["It shows the person in action and how the person affects others.", "It invents events to make the story exciting.", "It is always about someone who is alive.", "It never shows how the author feels."], 0, "This is one of the listed elements of a biography.", "elements", "medium"),
    mc("Where was Jane Addams born?", ["Cedarville, Illinois", "Chicago, Illinois", "New York City", "Wisconsin"], 0, "The Early Years section says she was born in Cedarville, Illinois.", "model", "easy"),
    mc("What was Hull House?", ["a settlement house for poor families in Chicago", "Jane’s childhood home", "a hospital for soldiers", "a school for wealthy children"], 0, "Hull House was a settlement house in a poor Chicago neighborhood.", "model", "medium"),
    mc("Which obstacle did Jane Addams face as a child?", ["tuberculosis of the spine", "a broken arm", "losing her father at age four", "moving to another country"], 0, "At age four she contracted tuberculosis of the spine.", "model", "medium"),
    mc("Which prize did Jane Addams receive in 1931?", ["the Nobel Peace Prize", "an Olympic medal", "a science award", "a writing prize"], 0, "She received the Nobel Peace Prize in 1931.", "model", "easy"),
    mc("Which section of the model biography lists the sources used?", ["Bibliography", "Introduction", "Obstacles", "Achievements"], 0, "The bibliography lists sources.", "model", "easy"),
    mc("What is the central idea of the Jane Addams biography?", ["She did not let obstacles stop her from helping others.", "She was the richest woman in Illinois.", "She loved reading at 3 a.m.", "She disliked her father."], 0, "The introduction says she did not let obstacles get in the way.", "model", "hard"),
    mc("Original: “Jane Addams was a social reformer and a Nobel Peace Prize winner.” Which is a true paraphrase?", ["Jane Addams worked to change some societal ills, and she won a Nobel Prize for her commitment to peace.", "Jane Addams was a Nobel Peace Prize winner and a social reformer.", "Jane Addams was a reformer and a Nobel Prize winner.", "Jane Addams was a social reformer and a Nobel Peace Prize winner."], 0, "A paraphrase restates the idea fully in your own words.", "research", "hard"),
    mc("Changing only the order of words in a source is…", ["plagiarizing", "paraphrasing", "citing", "summarizing"], 0, "Reordering the author’s words is still plagiarism.", "research", "medium"),
    mc("A source that is up to date and backs up all claims with evidence is…", ["reliable", "biased", "wordy", "passive"], 0, "That is the definition of a reliable source.", "research", "medium"),
    mc("A source written by an expert for a well-respected publication is…", ["credible", "biased", "irrelevant", "plagiarized"], 0, "Credible sources come from experts and respected publications.", "research", "medium"),
    mc("Which is an example of faulty reasoning?", ["using emotional appeal or stereotypes", "using logic", "using evidence", "citing experts"], 0, "Faulty reasoning relies on hyperbole, emotional appeal or stereotypes.", "research", "hard"),
    mc("Topic: Jane read with her father at 3:00 a.m. Which information is relevant?", ["Jane read classic literature and discussed the themes with her father.", "Jane drank hot tea while she read.", "Jane’s chair was made of wood.", "It was dark outside."], 0, "Only this detail helps the reader understand the topic.", "research", "medium"),
    mc("Which revision fixes the wordiness? “Most people usually think that all kittens are generally pretty playful.”", ["Most people think that kittens are playful.", "Most people usually always think kittens are generally playful.", "All people think all kittens are pretty playful in general.", "Kittens, most people usually think, are pretty generally playful."], 0, "Removing extra qualifiers makes the sentence clearer.", "style", "medium"),
    mc("Which word can replace “due to the fact that”?", ["because", "although", "however", "if"], 0, "Due to the fact that means because.", "style", "easy"),
    mc("Which word can replace “in the event that”?", ["if", "because", "must", "since"], 0, "In the event that means if.", "style", "easy"),
    mc("Which word can replace “it is crucial that”?", ["must", "if", "because", "maybe"], 0, "It is crucial that means must.", "style", "medium"),
    mc("Which is the best alternate for the word trip in a biography?", ["expedition", "poverty", "nestled", "village"], 0, "Expedition is listed as an alternate for trip.", "style", "medium"),
    mc("Which sentence is in active voice?", ["Jane wrote a letter.", "A letter was written by Jane.", "The letter was sent.", "A prize was given to Jane."], 0, "In active voice the subject, Jane, does the action.", "revise", "medium"),
    mc("Which sentence is in passive voice?", ["Hull House was opened by Jane Addams.", "Jane Addams opened Hull House.", "Jane helped poor families.", "She received a prize."], 0, "In passive voice the action is done to the subject.", "revise", "hard"),
    mc("During the second read of Say Back, what do listeners jot down?", ["What do I like? What do I want to know more about?", "Every spelling mistake", "The number of words", "Nothing"], 0, "Listeners answer these two questions.", "revise", "medium"),
    ptype("Mary grabbed four toy apples. **She** cradled two in each hand.", 0, "easy"),
    ptype("At the signal, she juggled **them** for two minutes.", 1, "easy"),
    ptype("The judges asked to see **her** toy apples.", 2, "medium"),
    ptype("Mary pointed to the table and said, “**Those** are my toy apples.”", 3, "hard"),
    ptype("The crowd cheered. **Everyone** was happy Mary won the contest.", 4, "hard"),
    ptype("The trophy, **which** was on the table, sparkled under the lights.", 5, "hard"),
    ptype("**Who** was the most surprised?", 6, "medium"),
    ptype("Mary **herself** could not believe she won.", 7, "medium"),
    mc("What is the last step when adding a digital image?", ["Give credit to your source.", "Open the document.", "Type a keyword.", "Click Insert."], 0, "Always give credit to the source of the image.", "research", "medium")
  ]
};

window.WRITING = (window.WRITING || []).concat([opinion, bio]);
})();
