// Module 4 Week 1: The Wanderer by Sharon Creech (paragraphs 1–109), vocabulary cards 4.1–4.13 and the teacher's group questions (Groups A–E).
// Summaries and questions are written for the platform; they are not the textbook text.
(function () {
const LS = window.LESSONS || [];
const V4 = [
  { w: "passage", pos: "n.", d: "A passage is a journey by ship.", simple: "A journey by ship.", ex: "We booked a passage on a cruise to Northern Europe.", ctx: "Sophie and her family make the long passage across the Atlantic Ocean to England.", syl: "pas·sage", ic: "field", talk: "Where would you like to go on a passage? How long would you be gone, and what type of ship would your passage take place on?" },
  { w: "craft", pos: "n.", d: "You can refer to a boat as a craft.", simple: "A boat.", ex: "The sleek craft sails smoothly through the waves.", ctx: "The Wanderer, a forty-five-foot sailboat, is the craft that carries the crew across the ocean.", syl: "craft", ic: "rows", talk: "When have you been on a craft? What was the experience like? Is there any type of craft you wish you could go on?" },
  { w: "metropolitan", pos: "adj.", d: "If you describe a place as metropolitan, you mean that the place has the characteristics of a large city.", simple: "Like a large, busy city.", ex: "The streets of the metropolitan community were filled with people and towering skyscrapers.", ctx: "Out on the ocean, the crew is far away from busy metropolitan streets, with no land in sight.", syl: "met·ro·pol·i·tan", ic: "house", talk: "Name some metropolitan cities. Would you call the area you live in metropolitan? Why or why not? How do you feel in a metropolitan area?" },
  { w: "destination", pos: "n.", d: "The destination is the place where you are going or are being sent.", simple: "The place you are going to.", ex: "Last year, we visited the twin Wailua waterfalls on Kauai, Hawaii, which is a popular tourist destination.", ctx: "The crew's final destination is England, where Bompie lives.", syl: "des·ti·na·tion", ic: "target", talk: "Where is your dream destination? What kinds of activities do people do at a popular holiday destination?" },
  { w: "impulsive", pos: "adj.", d: "Someone who is impulsive does things without thinking about them carefully first.", simple: "Acting without thinking first.", ex: "Dan showed his impulsive side when he jumped into the pool fully clothed.", ctx: "Sophie says one of her three sides is hardheaded and impulsive, and she describes Cody as loud and impulsive.", syl: "im·pul·sive", ic: "spark", talk: "Give examples of disruptive and appropriate impulsive behaviors. What can you do to control impulsive behaviors?" },
  { w: "motley", pos: "adj.", d: "A motley group has members that are all very different from one another.", simple: "Made up of very different kinds.", ex: "The box was filled with a motley collection of toy vehicles.", ctx: "Sophie sails with a motley crew: three very different uncles and two very different cousins.", syl: "mot·ley", ic: "scatter", talk: "When have you seen a motley assortment of things? Have you been part of a motley group? What are the benefits of working with a motley group?" },
  { w: "frets", pos: "v.", d: "Someone who frets about something worries about it.", simple: "Worries.", ex: "He frets whenever he is about to take a test.", ctx: "Sophie's mother frets over the bad habits Sophie might learn from her cousin Cody.", syl: "frets", ic: "q", talk: "What do people your age fret about? How can you stop fretting about an issue? What advice would you give a friend who frets?" },
  { w: "slew", pos: "n.", d: "A slew is a lot of something.", simple: "A lot of something.", ex: "Our dog has a slew of tennis balls to play with.", ctx: "To win her uncles over, Sophie spouts a slew of sailing and weather terms.", syl: "slew", ic: "scatter", talk: "Why is slew an inexact word? When is it better to say a slew than a specific number? Give examples." },
  { w: "extensive", pos: "adj.", d: "Something that is extensive is far-reaching or covers a large area.", simple: "Covering a large area; very large.", ex: "The store had an extensive selection of shoes.", ctx: "Uncle Dock gives Sophie's mother an extensive list of the safety equipment on the boat.", syl: "ex·ten·sive", ic: "field", talk: "Who is a famous person you have extensive knowledge about? Why does this person interest you, and how did you learn so much?" },
  { w: "trial", pos: "adj.", d: "When you take a trial run, you test or practice something before you actually do it.", simple: "Done as a test or practice.", ex: "Before the talent show, the group did a trial run of the song they had prepared.", ctx: "The crew sails along the Connecticut coastline at night on a trial run.", syl: "tri·al", ic: "bulb", talk: "Why is a trial run important? What products or performances have trial runs? What can you learn from one?" },
  { w: "scraggly", pos: "adj.", d: "Something that is scraggly is messy or raggedy looking.", simple: "Messy or raggedy looking.", ex: "The dog has scraggly fur and needs a bath and haircut.", ctx: "Sophie remembers a hill on Block Island with bright flowers and scraggly brush growing around the rocks.", syl: "scrag·gly", ic: "paw", talk: "What things could be described as scraggly? What does \"Do not judge a book by its cover\" mean, and how might it apply to something scraggly?" },
  { w: "coordination", pos: "n.", d: "If you have good coordination, you are able to move smoothly and efficiently.", simple: "The ability to move smoothly and well.", ex: "Table tennis is a game that requires good hand-eye coordination.", ctx: "Cody tells Brian that learning to juggle might help his coordination.", syl: "co·or·di·na·tion", ic: "whistle", talk: "What activities require good coordination? How could you improve your coordination in an activity?" },
  { w: "warping", pos: "v.", d: "If something is warping something, it is distorting it or twisting it out of shape.", simple: "Twisting something out of shape.", ex: "The funhouse mirror is warping their reflections.", ctx: "Sophie says the long duty watches are warping her sense of time.", syl: "warp·ing", ic: "cut", talk: "How might a recording that is warping your voice sound? What causes the distorted images when a mirror is warping a reflection?" }
].map(v => ({ ...v, src: "card" }));
const blankOf = v => { const m = v.ex.match(new RegExp(`\\b${v.w}\\b`, "i")); return m ? [v.ex.slice(0, m.index).trim(), v.ex.slice(m.index + m[0].length).replace(/^\s*/, " ").replace(/^ ([.,;:!?])/, "$1")] : null; };
// Three distractors that change with the word, so each question gets a different set.
const others = (v, n) => { const i = V4.indexOf(v); return [1, 4, 7].map(k => V4[(i + k) % V4.length]).slice(0, n); };

const wanderer = {
  id: "wanderer", art: "boat",
  title: "The Wanderer", shortTitle: "The Wanderer",
  sub: "Module 4 · Week 1 · a novel told in journal entries", author: "by Sharon Creech",
  tags: { sophie: "Sophie and her family", voyage: "The voyage", cody: "Cody's point of view", craft: "Point of view and figurative language", vocab: "Vocabulary" },
  objectives: [
    "Retell the main events of the voyage in order.",
    "Identify the point of view and explain how two narrators, Sophie and Cody, tell the story.",
    "Find figurative language such as personification and metaphor and explain what it means.",
    "Use the thirteen vocabulary words correctly in context.",
    "Support answers with evidence from the text."
  ],
  mainIdea: "Thirteen-year-old Sophie sails across the Atlantic on The Wanderer with her three uncles and two cousins to visit her grandfather Bompie in England. Sophie and her cousin Cody take turns telling the story in their journals, and the dangerous journey tests the whole crew.",
  summary: [
    "Sophie is thirteen. Her father calls her \"Three-sided Sophie\": one side is dreamy and romantic, one is logical and down-to-earth, and one is hardheaded and impulsive, like a mule. Her mother, a weaver, taught her to sail but worries about her being alone on the water.",
    "Sophie begs to join a voyage across the ocean on The Wanderer, a forty-five-foot sailboat, with a motley crew: her uncles Stew, Mo and Dock and her cousins Brian and Cody. Her mother frets that loud, impulsive Cody will be a bad influence. Uncle Stew and Uncle Mo try to talk Sophie out of the trip, but she impresses them with a slew of sailing terms, and Uncle Dock speaks up for her.",
    "Her mother lets her go because Uncle Dock shows her an extensive list of safety equipment, and because Bompie, Sophie's grandfather, is waiting on the other side of the ocean. Bompie is a teller of tales. At seventy-two he decided to go home to England, where he was born.",
    "The crew starts with a magical night trial run along the Connecticut coast. The route goes from Long Island Sound to Block Island, Martha's Vineyard, Cape Cod and Nova Scotia, and then across the Atlantic to Ireland and England. It should take three to four weeks.",
    "Cody keeps a \"dog-log\" for a summer project. Uncle Stew says everyone must teach something on the voyage. Cody offers to teach juggling, and Sophie decides to teach the stories Bompie taught her. Cody gives a juggling lesson with pretzel packets, but Brian thinks it is stupid and the lesson ends badly.",
    "Cody's entries show another side of the story. He is annoyed with his father, Uncle Mo, and with Brian, who is always making lists and acting like he knows everything. He learns that Sophie is an orphan who was adopted three years ago. Cody thinks her dreamy way of seeing the world is neat, and he admits to Brian that he likes Sophie better.",
    "On the shakedown sail toward Grand Manan Island, the long watches warp Sophie's sense of time. There is fog, strong wind and big waves. Uncle Stew seems to hope Sophie is scared. The boat springs leaks, Cody's jokes make Uncle Stew angry, and Sophie feels lonely on watch, but dolphins visiting the boat cheer her up.",
    "Sophie tells her first Bompie story: as a young man, Bompie drove his poor family's new car into a rushing creek, and the water turned it over. He escaped, and his mother gave him an apple pie because she was grateful he was alive. Later, Sophie and Uncle Dock juggle three pretzel packets, and Cody feels proud to be a teacher."
  ],
  characters: [
    ["Sophie", "The thirteen-year-old narrator. Dreamy, logical and stubborn (\"Three-sided Sophie\"). She loves the sea and was adopted three years ago."],
    ["Cody", "Sophie's cousin and the second narrator. Loud, impulsive and funny; keeps a \"dog-log\" and teaches juggling."],
    ["Brian", "Sophie's cousin, Uncle Stew's son. Quiet, studious and serious; always making lists."],
    ["Uncle Dock", "\"The good uncle\". He supports Sophie, keeps the captain's log and recites a poem about fog."],
    ["Uncle Stew", "Brian's father. Bossy and serious; he did not want Sophie to come and gets angry at Cody's jokes."],
    ["Uncle Mo", "Cody's father. Relaxed and lazy on board, but he can draw."],
    ["Bompie", "Sophie's grandfather, a teller of tales. At seventy-two he went home to England, the crew's destination."],
    ["Sophie's parents", "Her adoptive parents. Her mother is a weaver who worries about Sophie sailing."]
  ],
  timeline: [
    ["Before the trip", "Sophie convinces her uncles and her mother to let her sail."],
    ["Trial run", "The crew sails the Connecticut coast at night."],
    ["Block Island", "Sophie remembers a visit; she plans to teach Bompie's stories."],
    ["Juggling lesson", "Cody teaches juggling; Brian says it is stupid."],
    ["Shakedown", "Fog, wind, big waves and leaks on the way to Grand Manan."],
    ["First story", "Sophie tells the story of Bompie and the car."],
    ["Success", "Sophie and Uncle Dock juggle three pretzel packets."]
  ],
  tlHead: "Events in order",
  facts: [
    ["Sophie's age", "13"], ["Name of the boat", "The Wanderer"], ["Length of the boat", "45 feet"],
    ["The crew", "3 uncles and 2 cousins"], ["Destination", "England (Bompie)"], ["Bompie's age when he went home", "72"],
    ["Expected length of the trip", "3 to 4 weeks"], ["Size of the waves", "6 to 8 feet"], ["Years Sophie has lived with her adoptive parents", "3"]
  ],
  map: [
    { t: "Three-sided Sophie", para: "¶1–6", tag: "sophie", s: "Sophie, who is thirteen, explains that her father calls her Three-sided Sophie: dreamy, logical, and hardheaded like a mule. Her mother taught her to sail but wants her to stay safe at home. Sophie is going to sail across the ocean." },
    { t: "Winning a place aboard", para: "¶6–10", tag: "sophie", s: "Sophie's \"mule-self\" begs for a place on a forty-five-foot sailboat with her uncles Stew, Mo and Dock and her cousins Brian and Cody. Her mother frets about Cody. Uncles Stew and Mo try to talk her out of it, but Uncle Dock supports her. Her mother agrees because of Dock's safety list and because Bompie is waiting." },
    { t: "Bompie", para: "¶11–14", tag: "sophie", s: "Bompie is Sophie's grandfather and a teller of tales. He is a man of three sides, like Sophie. At seventy-two he decided to go home to England, and nothing could stop him." },
    { t: "Afloat", para: "¶15–24", tag: "voyage", s: "The voyage begins with a magical night trial run along the Connecticut coast. The route goes to Block Island, Martha's Vineyard, Cape Cod, Nova Scotia, Ireland and England. Cody keeps a dog-log, Uncle Dock keeps the captain's log, and Uncle Mo says he will keep it all in his head." },
    { t: "Everyone teaches something", para: "¶25–42", tag: "voyage", s: "Uncle Stew says each person must teach something. Cody offers juggling. Near Block Island, Sophie remembers a visit long ago and decides to teach Bompie's stories. Cody catches bluefish, and Sophie will have to clean the next one." },
    { t: "Slugs and Bananas (Cody)", para: "¶43–49", tag: "cody", s: "Cody complains that his father lies around like a slug and barks orders. He learns Sophie is an orphan who was adopted three years ago. Brian says she lives in a dream world, but Cody thinks it is neat." },
    { t: "Juggling", para: "¶50–62", tag: "voyage", s: "Cody teaches juggling with pretzel packets. Two packets are easy, but three are hard. Brian calls it stupid, and the lesson ends badly when Cody mentions his coordination. Next they will sail three or four days to Nova Scotia with no land in sight." },
    { t: "Blah-Blah-Blah (Cody)", para: "¶63–69", tag: "cody", s: "Cody is annoyed that Brian talks as if he knows everything. Brian asks whether Cody likes Sophie better, and Cody says yes. Sophie will tell her first Bompie story tomorrow." },
    { t: "Shakedown", para: "¶70–82", tag: "craft", s: "Long duty watches are warping Sophie's sense of time. Uncle Dock calls the wind a capricious lady and recites a poem about fog on little cat feet. Huge waves come; Uncle Stew calls them baby waves and seems to hope Sophie is scared. The boat has leaks." },
    { t: "Dolphins and duties", para: "¶83–94", tag: "voyage", s: "Dolphins visit three times and Cody calls them \"dolphin darlings\". The crew learns to use a sextant. Uncle Stew gets angry because Cody jokes too much, and Uncle Dock is annoyed too. Sophie dreams of being adrift. They are thirty-six miles from Grand Manan." },
    { t: "Bompie and the Car (Cody)", para: "¶95–109", tag: "cody", s: "Sophie tells her first Bompie story: Bompie drove his family's new car into a rushing creek and lost it, but his mother gave him an apple pie because he was alive. Then Sophie and Uncle Dock juggle three packets, and Cody is proud to be a teacher." }
  ],
  flags: [],
  tips: [
    "Know the two narrators: Sophie writes the sections marked SOPHIE, and Cody writes the sections marked CODY in his dog-log. Both use first-person pronouns: I, me and my.",
    "Know the family: Uncle Stew is Brian's father, Uncle Mo is Cody's father, and Uncle Dock is \"the good uncle\".",
    "Know Sophie's three sides: dreamy, logical and hardheaded (mule-side).",
    "For figurative language, quote the words, name the type, and explain the meaning: the wind is \"a capricious lady\" (personification: the wind changes its mind).",
    "Learn the route: Block Island, Martha's Vineyard, Cape Cod, Nova Scotia, Ireland, England."
  ],
  vocab: V4,
  mcq: [
    ["How old is Sophie?", ["thirteen", "eleven", "fifteen", "seventy-two"], 0, "Sophie says, \"I am thirteen.\"", "", "sophie", "Recall"],
    ["Why does Sophie's father call her \"Three-sided Sophie\"?", ["She is dreamy, logical and hardheaded.", "She has three brothers.", "She can sail three kinds of boats.", "She lives in three different houses."], 0, "Her three sides are dreamy and romantic, logical and down-to-earth, and hardheaded and impulsive.", "", "sophie", "Understanding"],
    ["Which side of Sophie does her father compare to a mule?", ["her hardheaded side", "her dreamy side", "her logical side", "her funny side"], 0, "Mules are stubborn, like her hardheaded side.", "", "sophie", "Understanding"],
    ["What is The Wanderer?", ["a forty-five-foot sailboat", "Sophie's grandfather", "a song Bompie sang", "an island near Nova Scotia"], 0, "Sophie begs for a place aboard a forty-five-foot sailboat, and the boat is named The Wanderer.", "", "voyage", "Recall"],
    ["Who is on the crew with Sophie?", ["three uncles and two cousins", "her parents and Bompie", "two uncles and three cousins", "only Uncle Dock"], 0, "The crew is Uncles Stew, Mo and Dock and cousins Brian and Cody.", "", "sophie", "Recall"],
    ["Why does Sophie's mother worry about Cody?", ["He is loud and impulsive and might teach Sophie bad habits.", "He cannot swim.", "He gets seasick.", "He does not like Sophie."], 0, "She frets over the bad habits Sophie might learn from Cody.", "", "sophie", "Understanding"],
    ["Which uncle speaks up for Sophie and says she knows more about boats than the boys?", ["Uncle Dock", "Uncle Stew", "Uncle Mo", "Bompie"], 0, "Uncle Dock, \"the good uncle\", supports her.", "", "sophie", "Recall"],
    ["What are the two reasons Sophie's mother lets her go?", ["Uncle Dock's safety list, and Bompie is waiting across the ocean", "Sophie's good grades and her father's advice", "The boat is new and the weather is perfect", "Brian promised to watch Sophie"], 0, "Dock's extensive safety list and Bompie on the other side comfort her mother.", "", "sophie", "Understanding"],
    ["Where is the crew's final destination?", ["England", "Nova Scotia", "Ireland", "Block Island"], 0, "Bompie went home to England, and the crew is sailing to see him.", "", "voyage", "Recall"],
    ["Who is Bompie?", ["Sophie's grandfather, a teller of tales", "the boat's captain", "Cody's dog", "a neighbor in England"], 0, "Bompie is Sophie's grandfather and the uncles' father.", "", "sophie", "Recall"],
    ["How long does Uncle Dock think the trip will take?", ["three to four weeks", "three to four days", "two months", "one year"], 0, "He estimates three to four weeks, depending on stops.", "", "voyage", "Recall"],
    ["What does Cody call his journal?", ["a dog-log", "a captain's log", "a diary", "a list"], 0, "Cody calls his journal a dog-log.", "", "cody", "Recall"],
    ["Why is Cody keeping a dog-log?", ["It is a summer project; it was that or read five books.", "Uncle Dock made him.", "He wants to be a writer.", "He is writing about his dog."], 0, "Cody says it was either the dog-log or reading five books.", "", "cody", "Recall"],
    ["What does Uncle Stew say each person must do on the voyage?", ["teach the others something", "cook every night", "write a poem", "keep a journal"], 0, "Uncle Stew says each of them has to teach something along the way.", "", "voyage", "Recall"],
    ["What does Sophie decide to teach?", ["the stories Bompie taught her", "how to navigate by the stars", "how to juggle", "how to fish"], 0, "Sophie decides to teach the stories Bompie taught her.", "", "voyage", "Recall"],
    ["What does Cody learn about Sophie in \"Slugs and Bananas\"?", ["She is an orphan who was adopted three years ago.", "She was born in England.", "She cannot sail.", "She is afraid of dolphins."], 0, "Cody writes that her parents are adoptive and she has lived with them three years.", "", "cody", "Understanding"],
    ["What do the crew use to practise juggling?", ["packets of pretzels", "oranges", "tennis balls", "fish"], 0, "They practise with packets of pretzels.", "", "voyage", "Recall"],
    ["What does Brian ask Cody in \"Blah-Blah-Blah\"?", ["whether Cody likes Sophie better than him", "whether Cody can sail", "where Bompie lives", "how to juggle"], 0, "Brian asks, \"You like Sophie better than me, don't you?\" and Cody says yes.", "", "cody", "Recall"],
    ["Why is Sophie's sense of time warped during the shakedown?", ["Long duty watches blur day and night together.", "She lost her watch.", "The clocks on the boat broke.", "She slept for two days."], 0, "Four-hour watches day and night make the days merge together.", "", "voyage", "Understanding"],
    ["Uncle Dock calls the wind \"a capricious lady.\" What kind of figurative language is this?", ["personification", "simile", "onomatopoeia", "hyperbole"], 0, "The wind is given human qualities, so it is personification.", "", "craft", "Analysis"],
    ["What does \"a capricious lady\" tell you about the wind?", ["It changes suddenly and comes in fits and starts.", "It is always gentle.", "It never stops blowing.", "It is warm."], 0, "Capricious means changing suddenly, like the wind that comes in fits and starts.", "", "craft", "Analysis"],
    ["Uncle Dock's poem describes fog creeping on little cat feet. What does this image suggest?", ["The fog moves in quietly and softly.", "The fog is loud.", "There are cats on the boat.", "The fog is dangerous to cats."], 0, "Cats move silently, so the fog creeps in quietly.", "", "craft", "Analysis"],
    ["Why does Uncle Stew call the big waves \"baby waves\"?", ["to make Sophie's fear seem silly", "because the waves were very small", "because he was scared", "to teach Cody a lesson"], 0, "He seemed to hope Sophie was scared, so he made the waves sound small.", "", "craft", "Inference"],
    ["How does Sophie answer when Uncle Stew asks if she is scared?", ["She says no, but she really is scared.", "She says yes and cries.", "She laughs and says the waves are small.", "She asks to go home."], 0, "She says she is not scared, but admits she was and didn't want him to know.", "", "sophie", "Understanding"],
    ["Why does Uncle Stew get mad at Cody?", ["Cody jokes instead of learning skills that could save lives.", "Cody broke the sextant.", "Cody ate all the pretzels.", "Cody fell asleep on watch."], 0, "Stew says not everything is funny and everyone must be able to save the others.", "", "voyage", "Understanding"],
    ["What cheers Sophie up during the shakedown?", ["dolphins swimming alongside the boat", "a letter from her mother", "a visit to an island", "a phone call from Bompie"], 0, "Sophie calls the dolphins the most graceful creatures she has ever seen.", "", "voyage", "Recall"],
    ["In Bompie's story, what did his family trade for a car?", ["two mules", "a cow", "their farm", "a boat"], 0, "The poor family traded two mules for a car.", "", "sophie", "Recall"],
    ["What happened to the car in Bompie's story?", ["The rushing creek turned it over and it floated away.", "It ran out of gas.", "Bompie sold it.", "It got stuck in the mud."], 0, "A wall of water turned the car over, and it floated down the stream.", "", "sophie", "Recall"],
    ["Why did Bompie's mother give him an apple pie?", ["She was grateful he was alive.", "It was his birthday.", "He saved the car.", "He drove well."], 0, "Sophie explains that his mother was grateful he was alive.", "", "sophie", "Inference"],
    ["From whose point of view is \"Bompie and the Car\" told?", ["Cody's", "Sophie's", "Bompie's", "Uncle Dock's"], 0, "The heading says CODY, and he tells what happened when Sophie told the story.", "", "cody", "Analysis"],
    ["What point of view is The Wanderer written in?", ["first person, with two narrators", "third person", "second person", "first person, with one narrator"], 0, "Sophie and Cody each tell parts of the story using I, me and my.", "", "craft", "Analysis"],
    ["How does Cody feel at the end of this part of the story?", ["proud, because his students learned to juggle", "angry at Sophie", "bored and sleepy", "scared of the waves"], 0, "Cody writes, \"I felt pretty good myself. I'm a teacher!\"", "", "cody", "Inference"],
    ...V4.map((v, i) => [`What does ${v.w} mean?`, [v.simple, ...others(v, 3).map(x => x.simple)], 0, v.d, "", "vocab", i % 3 === 2 ? "Understanding" : "Recall"]),
    ...V4.map(v => { const b = blankOf(v); return [`Which word completes the sentence? “${b ? `${b[0]} ___${b[1]}` : v.ex}”`, [v.w, ...others(v, 3).map(x => x.w)], 0, `${v.w}: ${v.simple}`, "", "vocab", "Understanding"]; })
  ],
  tf: [
    ["Sophie's father says her logical side is most like him.", true, "He says her logical side is most like him and her dreamy side is most like her mother.", "", "sophie"],
    ["Sophie's mother is happy for Sophie to sail alone on the water.", false, "Her mother wants Sophie to stay home where it is safe.", "", "sophie"],
    ["Uncle Stew and Uncle Mo tried hard to talk Sophie out of the trip.", true, "They said it would be a bunch of guys and hard work.", "", "sophie"],
    ["Bompie was born in England.", true, "He wanted to go home to the place where he was born, England.", "", "sophie"],
    ["Bompie decided to go home to England at age seventy-two.", true, "At seventy-two, Bompie decided to go home.", "", "sophie"],
    ["The first leg of the journey goes through Long Island Sound to Block Island.", true, "That is the first part of the route.", "", "voyage"],
    ["Uncle Mo keeps the official captain's log.", false, "Uncle Dock keeps the captain's log; Uncle Mo keeps it all in his head.", "", "voyage"],
    ["Cody offers to teach everyone how to juggle.", true, "Cody says he could teach them all how to juggle.", "", "voyage"],
    ["Brian thinks the juggling lesson is a great idea.", false, "Brian keeps saying it is stupid.", "", "voyage"],
    ["Cody thinks it is kind of neat that Sophie lives in a dream world.", true, "Cody says it is better than moping about being an orphan.", "", "cody"],
    ["Cody tells Brian that he likes Sophie better.", true, "Cody answers, \"Yep,\" and says it is the truth.", "", "cody"],
    ["On the shakedown, the duty watches are four hours on and eight hours off.", true, "Sophie describes four hours on and eight hours off.", "", "voyage"],
    ["Uncle Stew calls the six-to-eight-foot waves \"baby waves\".", true, "Sophie thought the waves were huge, but Stew called them baby waves.", "", "craft"],
    ["The Wanderer had no problems at all on the shakedown.", false, "The boat had leaks in the aft cabin and water in the sump.", "", "voyage"],
    ["Dolphins visited the boat three times.", true, "Sophie says dolphins have visited them three times.", "", "voyage"],
    ["In Bompie's story, there was a bridge over the creek.", false, "There was no bridge; people always waded across.", "", "sophie"],
    ["Bompie's father gave him a scolding after he lost the car.", true, "He got a scolding from his father and an apple pie from his mother.", "", "sophie"],
    ["By the end, Sophie and Uncle Dock can juggle three pretzel packets.", true, "They juggled three packets for a couple of minutes.", "", "cody"],
    ...V4.filter((_, i) => i % 2 === 0).map(v => [`${v.w[0].toUpperCase() + v.w.slice(1)} means: ${v.simple.toLowerCase()}`, true, v.d, "", "vocab"])
  ],
  short: [
    ["Describe Sophie's three sides.", "Her dreamy, romantic side; her logical, down-to-earth side; and her hardheaded, impulsive \"mule\" side.", "sophie"],
    ["How does Sophie convince her uncles to let her come?", "She uses her stubborn mule-self, spouts a slew of sailing and weather terms, and Uncle Dock says she knows more about boats than the boys.", "sophie"],
    ["Why does Sophie's mother finally let her go?", "Uncle Dock gave her an extensive safety list, and Bompie is on the other side of the ocean waiting for them.", "sophie"],
    ["Why is the crew sailing to England?", "To visit Bompie, Sophie's grandfather, who went home to England where he was born.", "voyage"],
    ["What does each crew member have to do according to Uncle Stew?", "Each person has to teach the others something along the way.", "voyage"],
    ["What does Sophie decide to teach, and why is it a good choice?", "She decides to teach Bompie's stories, which she knows well and which connect the crew to the person they are sailing to see.", "voyage"],
    ["What does Cody think of his father, Uncle Mo?", "He thinks his father lies around like a slug, does not help and barks orders.", "cody"],
    ["What does Cody reveal about Sophie's family?", "Sophie is an orphan; her parents adopted her three years ago, but she talks about them as her real parents.", "cody"],
    ["How does the juggling lesson go?", "Two packets are easy, but three make everyone clumsy. Brian says it is stupid, and the lesson stops when it gets ugly.", "voyage"],
    ["How is time different on the ocean for Sophie?", "Long watches make day and night merge, so there is no yesterday or tomorrow, only one huge present.", "voyage"],
    ["How does Uncle Stew treat Sophie during the big waves?", "He calls the waves baby waves and asks if she is scared, as if he hopes she is.", "craft"],
    ["Why does Uncle Stew get angry with Cody during the sextant lesson?", "Cody jokes instead of learning; Stew says everyone must be able to save the others' lives at sea.", "voyage"],
    ["Retell Bompie's car story in two or three sentences.", "Bompie drove his poor family's new car home in the rain and tried to cross a rushing creek. The water turned the car over and it floated away. His father scolded him, but his mother gave him an apple pie because he was alive.", "sophie"],
    ["How does Cody feel at the end of the section, and why?", "Proud, because Sophie and Uncle Dock juggled three pretzel packets, so he feels like a real teacher.", "cody"],
    ["What point of view is the story told from? How do you know?", "First person, with two narrators. The sections are headed SOPHIE or CODY, and each uses I, me and my.", "craft"]
  ],
  critical: [
    "How are Sophie's three sides shown in the way she acts on the voyage?",
    "Why do you think Uncle Stew did not want Sophie to come?",
    "How does reading Cody's dog-log change the way you see Sophie?",
    "Why might Sophie talk about her adoptive parents as her real parents?",
    "Is Cody's joking helpful or harmful on a dangerous voyage? Explain.",
    "What does the crew learn from teaching each other?",
    "Why do you think Bompie's stories are so important to Sophie?"
  ],
  criticalGuide: "Answers may vary. Strong responses use evidence from the text: Sophie's three sides, Uncle Stew's \"baby waves\", Cody's dog-log entries, the juggling lesson, the shakedown and the story of Bompie and the car.",
  fill: [
    ["Sophie is", " years old.", ["13", "thirteen"]],
    ["The name of the boat is The", ".", ["wanderer"]],
    ["The boat is", " feet long.", ["45", "forty-five", "forty five"]],
    ["Sophie's grandfather is called", ".", ["bompie"]],
    ["Bompie went home to", ".", ["england"]],
    ["Cody calls his journal a", ".", ["dog-log", "dog log"]],
    ["Cody teaches the crew how to", ".", ["juggle"]],
    ["They practise juggling with packets of", ".", ["pretzels", "pretzel"]],
    ["Uncle Dock calls the wind \"a capricious", ".\"", ["lady"]],
    ["In Bompie's story, his family traded two", " for a car.", ["mules", "mule"]],
    ["Bompie's mother gave him an apple", ".", ["pie"]],
    ...V4.map(v => { const b = blankOf(v); return b ? [b[0], b[1], [v.w]] : null; }).filter(Boolean)
  ],
  order: [
    "Sophie convinces her uncles and mother to let her sail.",
    "The crew sails a night trial run along the Connecticut coast.",
    "Uncle Stew says everyone must teach something.",
    "Cody gives the first juggling lesson.",
    "The shakedown sail brings fog, big waves and leaks.",
    "Sophie tells the story of Bompie and the car.",
    "Sophie and Uncle Dock juggle three pretzel packets."
  ],
  writing: [
    { h: "Group A: Figurative language", ref: "Group A · Figurative language · ¶1–14", q: "Identify examples of figurative language and explain what each means. Then answer: What is the Wanderer? What helps you clarify this?",
      m: "1. \"Listening to the sea calling me\" is personification: the sea seems to call Sophie, which shows how strongly she wants to sail.\n2. \"Dreamland or earthland or mule-land\" is a metaphor for Sophie's three sides: dreamy, logical and stubborn.\n3. \"My mule-self begged a place aboard\" is a metaphor: her stubborn side would not give up.\n4. \"I'll string you all up by your toes\" is hyperbole: her mother would be very angry if Sophie got hurt.\n\nThe Wanderer is the forty-five-foot sailboat the crew sails across the ocean. Clues: Sophie begs for a place \"aboard a forty-five-foot sailboat\", the name is written in italics like a boat's name, and she mentions \"the gentle rocking of The Wanderer.\"",
      min: 60, keys: ["personification", "metaphor", "sailboat", "mule"] },
    { h: "Group B: Point of view", ref: "Group B · Point of view · ¶43–49", q: "What point of view is the story written in? Give evidence. Then answer: How does Cody feel about Sophie? How do you know?",
      m: "The story is written in the first-person point of view, with two narrators. The sections are marked SOPHIE or CODY, and each narrator uses I, me and my, for example \"I am thirteen\" and \"My father is driving me bananas.\"\n\nCody likes and respects Sophie. He wants to slug Uncle Stew when he calls her \"the orphan\". He thinks it is \"kind of neat\" that she lives in a dream world. Later, when Brian asks if he likes Sophie better, Cody says, \"Yep,\" and adds that it is the truth.",
      min: 60, keys: ["first", "Sophie", "Cody", "I"] },
    { h: "Group C: Figurative language", ref: "Group C · Figurative language · ¶74–76", q: "Identify the personification in paragraph 74. Then answer: Why would Uncle Stew want Sophie to be scared?",
      m: "In paragraph 74, Uncle Dock calls the wind \"a capricious lady\" because it comes in fits and starts. The wind is given the human quality of changing its mind. The fog is also personified: it creeps in on \"little cat feet\" and later on \"tiger feet\".\n\nUncle Stew did not want Sophie on the trip. He thought it would be a trip for \"a bunch of guys\" and too hard for a girl. If Sophie were scared, it would prove him right. That is why he calls the huge waves \"baby waves\" and seems to hope she is scared.",
      min: 60, keys: ["capricious", "wind", "personification", "Stew"] },
    { h: "Group D: Discussion", ref: "Group D · Discussion · ¶74–82", q: "How does Sophie's Uncle Dock describe the foggy weather? How does this description reflect on the events in the story?",
      m: "Uncle Dock recites a poem about fog creeping along on little cat feet. Sophie then sees the fog as hundreds of little cat feet tiptoeing, and later as great big tiger feet when it gets thicker.\n\nThe description shows that danger can creep up quietly. The soft cat feet turn into tiger feet, just as the calm trip turns rough: Sophie feels lonely and mournful, the wind gets strong, the waves grow to six or eight feet, and the boat starts to leak. The fog also shows that the crew cannot see what lies ahead on the open ocean.",
      min: 60, keys: ["cat feet", "fog", "tiger", "waves"] },
    { h: "Group E: Literary elements", ref: "Group E · Literary elements · ¶95–109", q: "Reread paragraphs 97–101, then summarize the Bompie story that Sophie tells the crew. Why do you think Sophie chose to tell this Bompie story?",
      m: "When Bompie was a young man, his poor family traded two mules for a car, but no one knew how to drive. Bompie volunteered to drive it home in the pouring rain. There was no bridge over the creek, so he drove into the rushing water. A wall of water turned the car over, and Bompie scrambled out and watched it float away. His father scolded him, but his mother gave him an apple pie because she was grateful he was alive.\n\nSophie may have chosen this story because the crew had just faced dangerous water and arguments. The story shows that being safe and alive matters more than mistakes, just as everyone on The Wanderer must look after each other. It also helps the crew get to know Bompie, the person they are sailing to see.",
      min: 80, keys: ["mules", "creek", "apple pie", "alive"] },
    { h: "Words for the journey", ref: "Vocabulary cards", q: "Write a short paragraph about the voyage of The Wanderer using at least five of these words: passage, craft, destination, impulsive, motley, frets, slew, extensive, trial, coordination, warping.",
      m: "The Wanderer is the craft that carries a motley crew on a long passage to England, their destination. Before they leave, Sophie's mother frets about the trip, but Uncle Dock shows her an extensive safety list. The crew sails a trial run first. On the voyage, Cody teaches juggling to help everyone's coordination, and the long watches start warping Sophie's sense of time.",
      min: 50, keys: ["craft", "motley", "passage", "destination", "trial"] }
  ]
};
window.LESSONS = LS.concat([wanderer]);
})();
