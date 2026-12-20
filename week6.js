// W6 Quiz 2. Original practice aligned to IXL Grade 6 skill IDs.
// Append so saved question indices still refer to the original questions.
(() => {
const lookup = (lessons, id) => lessons.find(l => l.id === id);
const pov = lookup(window.READSKILLS, "rp1");
const fig = lookup(window.READSKILLS, "rf1");
const subject = lookup(window.GRAMMAR, "p23");
const possess = lookup(window.GRAMMAR, "p24");
const story = lookup(window.LESSONS, "wanderer");
const add = (lesson, tag, lv, q, s, o, ex) =>
  lesson.qs.push({ t: "pick", q, s, o, a: 0, ex, tag, lv });

// TTM. Compare a participant's account with an outside report.
const reports = [
  ["I weighed each hatchling before feeding it.", "The keeper weighed each hatchling before feeding it."],
  ["We saw steam rising from the crater.", "The hikers saw steam rising from the crater."],
  ["A ranger showed me the tracks beside the stream.", "A ranger showed Luis the tracks beside the stream."],
  ["Our cameras captured a fox at midnight.", "The researchers’ cameras captured a fox at midnight."],
  ["During my dive, a turtle swam past the reef.", "During Hana’s dive, a turtle swam past the reef."],
  ["The pilot gave us a tour of the cockpit.", "The pilot gave the students a tour of the cockpit."],
  ["At sunrise I recorded the air temperature.", "At sunrise the observer recorded the air temperature."],
  ["We planted reeds to protect the riverbank.", "The volunteers planted reeds to protect the riverbank."],
  ["My first interview lasted ten minutes.", "The reporter’s first interview lasted ten minutes."],
  ["The storm forced us to turn back.", "The storm forced the climbers to turn back."],
  ["I tested the water in three wells.", "The engineer tested the water in three wells."],
  ["Our team mapped the ruins from above.", "The survey team mapped the ruins from above."],
  ["As a child, I sold dates at the market.", "As a child, Omar sold dates at the market."],
  ["We counted forty nests on the island.", "The biologists counted forty nests on the island."],
  ["The coach taught me how to pace a race.", "The coach taught Salma how to pace a race."],
  ["My sketch shows the position of the moon.", "The astronomer’s sketch shows the position of the moon."],
  ["Our neighbors helped us clear the dunes.", "The residents’ neighbors helped them clear the dunes."],
  ["I found the letter in a museum archive.", "The historian found the letter in a museum archive."],
  ["We measured the shadow every hour.", "The class measured the shadow every hour."],
  ["The mayor asked me to photograph the bridge.", "The mayor asked Karim to photograph the bridge."],
  ["On my second trip, the glacier looked smaller.", "On Noor’s second trip, the glacier looked smaller."],
  ["Our guide explained how the canal works.", "The tourists’ guide explained how the canal works."],
  ["The nurse handed us protective masks.", "The nurse handed the visitors protective masks."],
  ["I repaired the sail with a strip of canvas.", "The sailor repaired the sail with a strip of canvas."],
  ["We watched the eclipse through special glasses.", "The children watched the eclipse through special glasses."]
];
reports.forEach(([first, third], i) => {
  const cue = first.match(/\b(I|we|our|my|me|us)\b/i)[0];
  const why = "“" + cue + "” includes the writer in the account. The outside report describes the same event without including the writer.";
  const views = ["First person", "Third person", "Second person"];
  if (i % 2) [views[0], views[1]] = [views[1], views[0]];
  add(pov, "person", "easy", "Which point of view does the writer use?", i % 2 ? third : first, views, why + " Compare “" + (i % 2 ? first : third) + "”");
  const toFirst = i % 3 === 0;
  const target = toFirst ? first : third;
  const changed = target.replace(/weighed|saw|showed|captured|swam|gave|recorded|planted|lasted|forced|tested|mapped|sold|counted|taught|shows|helped|found|measured|asked|looked|explained|handed|repaired|watched/, verb => {
    const base = { weighed:"weigh", saw:"see", showed:"show", captured:"capture", swam:"swim", gave:"give", recorded:"record", planted:"plant", lasted:"last", forced:"force", tested:"test", mapped:"map", sold:"sell", counted:"count", taught:"teach", helped:"help", found:"find", measured:"measure", asked:"ask", looked:"look", explained:"explain", handed:"hand", repaired:"repair", watched:"watch" };
    return verb === "shows" ? "does not show" : "did not " + base[verb];
  });
  add(pov, "person", "medium", "Which rewrite keeps the facts but switches to " + (toFirst ? "first" : "third") + " person?",
    toFirst ? third : first, [target, changed, toFirst ? third : first], why);
});

// QX9. Distinguish the device from the effect it creates.
const devices = {
  Simile: "The comparison uses like or as.",
  Metaphor: "The writer describes one thing as another.",
  Personification: "A nonhuman thing is given a human action.",
  Idiom: "The phrase has a familiar meaning beyond its literal words.",
  Onomatopoeia: "The word imitates a sound."
};
const examples = [
  ["Simile", "The ice was as thin as paper.", "It could break easily.", "It was covered in writing.", "It was neatly folded."],
  ["Simile", "The swimmers moved like arrows through the pool.", "They moved quickly and directly.", "They kept circling.", "They floated without moving."],
  ["Simile", "Her voice shook like a leaf in a storm.", "She sounded unsteady.", "She spoke in a deep voice.", "She sang in tune."],
  ["Simile", "The path curved like a ribbon around the hill.", "It followed a winding route.", "It went straight uphill.", "It ended at a gift shop."],
  ["Simile", "His hands felt as rough as sandpaper.", "His skin felt coarse.", "His fingers felt cold.", "His palms were wet."],
  ["Metaphor", "The crowded hallway was a river of students.", "Students flowed along in a crowd.", "Students were swimming.", "The hall was empty."],
  ["Metaphor", "The attic was an oven by noon.", "The room was extremely hot.", "The room smelled of bread.", "The room was spotless."],
  ["Metaphor", "The stars were pinholes in a dark curtain.", "Tiny points of light showed in the darkness.", "The sky was completely black.", "A bright sheet covered the stars."],
  ["Metaphor", "The instructions were a maze.", "The directions were confusing.", "The directions were brief.", "The directions led to a garden."],
  ["Metaphor", "Grandma’s stories are a bridge to the past.", "They connect us with earlier times.", "They explain how to build roads.", "They predict the future."],
  ["Personification", "The old gate complained each time it opened.", "The gate made an unpleasant noise.", "The gate stayed locked.", "The gate opened silently."],
  ["Personification", "The last cookie begged me to eat it.", "The cookie looked tempting.", "The cookie was stale.", "The cookie was hidden."],
  ["Personification", "The sun peeked shyly through the clouds.", "Only a little sunlight appeared.", "The sun shone at full strength.", "The sky stayed completely dark."],
  ["Personification", "The branches waved goodbye to the train.", "The branches moved as the train left.", "The train stopped for passengers.", "The branches blocked the track."],
  ["Personification", "The alarm scolded me out of bed.", "A harsh noise woke the speaker.", "A soft tune helped the speaker sleep.", "The alarm failed to ring."],
  ["Idiom", "I was on the fence about joining the band.", "I had not decided yet.", "I was fixing the stage.", "I had already signed up."],
  ["Idiom", "After three attempts, the team threw in the towel.", "The team gave up.", "The team won easily.", "The team changed uniforms."],
  ["Idiom", "Lara let the cat out of the bag about the surprise.", "Lara revealed a secret.", "Lara bought a pet.", "Lara forgot the plan."],
  ["Idiom", "Dad felt under the weather and stayed home.", "Dad felt ill.", "Dad wanted to watch the rain.", "Dad felt energetic."],
  ["Idiom", "The new captain broke the ice with a joke.", "The captain helped everyone relax.", "The captain damaged the boat.", "The captain ended the meeting."],
  ["Onomatopoeia", "Clink! The coin hit the metal tray.", "A short metallic sound", "A low continuous rumble", "A gentle rustle"],
  ["Onomatopoeia", "The bacon began to sizzle in the pan.", "A steady frying sound", "A single loud knock", "A high musical note"],
  ["Onomatopoeia", "Thud! The heavy sack landed on the floor.", "A dull impact", "A soft whisper", "A long whistle"],
  ["Onomatopoeia", "The balloon burst with a pop.", "A quick sharp sound", "A repeated tapping", "A slow scraping sound"],
  ["Onomatopoeia", "The snake let out a hiss.", "Air escaping in a narrow stream", "A heavy object falling", "Bells ringing together"]
];
examples.forEach(([type, sentence, meaning, wrong, other], i) => {
  const distractors = Object.keys(devices).filter(d => d !== type);
  distractors.splice(i % distractors.length, 1);
  const ex = devices[type] + " Here the effect is clear from this detail: " + meaning;
  add(fig, "types", "easy", "Which device is used in this sentence?", sentence,
    [type, ...distractors], ex);
  add(fig, "meaning", "medium", "What does the writer help you imagine or understand?", sentence,
    [meaning, wrong, other], ex);
});

// RUD and TLV. Each row pairs a subject form with its object form.
const forms = [
  ["I", "me", "___ packed a lunch for the trip.", "The librarian recognized ___ at once.", "Mia and ___ organized the exhibit.", "The driver waited for Mia and ___.", "It was ___ who called the office."],
  ["he", "him", "___ designed a new kite.", "Did the referee see ___?", "Jude and ___ share a locker.", "We invited Jude and ___ to dinner.", "The winner was ___."],
  ["she", "her", "___ reads the morning news.", "The crowd cheered for ___.", "___ and Dina took the early bus.", "Dad drove Dina and ___ home.", "It was ___ who found the ring."],
  ["we", "us", "___ practice every Friday.", "The coach gave ___ a map.", "Our cousins and ___ explored the fort.", "The guard spoke to our cousins and ___.", "The last guests to arrive were ___."],
  ["they", "them", "___ carried the tent uphill.", "A guide led ___ across the stream.", "___ and the adults cleaned the beach.", "The mayor thanked the adults and ___.", "It was ___ who planted the roses."],
  ["I", "me", "After the show, ___ swept the stage.", "A letter arrived for ___.", "My brother and ___ divided the chores.", "She saved seats for my brother and ___.", "The speaker on the recording was ___."],
  ["he", "him", "At sunset, ___ lit the lantern.", "A reporter interviewed ___ yesterday.", "His uncle and ___ fixed the pump.", "Please ask his uncle and ___ to wait.", "It was ___ who locked the gate."],
  ["she", "her", "Before lunch, ___ mailed the parcel.", "A bright flash startled ___.", "Her sister and ___ baked rolls.", "We sat near her sister and ___.", "The first runner across the line was ___."],
  ["we", "us", "Every winter, ___ collect blankets.", "The director chose ___ for the play.", "The seniors and ___ painted the mural.", "She took a photo of the seniors and ___.", "It was ___ who delivered the supplies."],
  ["they", "them", "On Saturdays, ___ sell fresh bread.", "The musicians waved at ___.", "The twins and ___ built a raft.", "The captain trusted the twins and ___.", "The volunteers at the entrance were ___."]
];
forms.forEach(([sub, obj, ...lines]) => lines.forEach((s, i) => {
  const pair = i % 2 ? [obj, sub] : [sub, obj];
  const options = pair.map(w => s.startsWith("___") ? w[0].toUpperCase() + w.slice(1) : w);
  const reason = [
    "The pronoun does the action, so use the subject form.",
    "The pronoun receives an action or follows a preposition, so use the object form.",
    "Both people or groups do the action. Remove the other subject to check the pronoun.",
    "The pronoun is part of a compound object. Remove the other object to check the form.",
    "In the formal style taught here, a pronoun that renames the subject after was or were takes the subject form."
  ][i];
  add(subject, ["so","so","compound","compound","linking"][i], i < 2 ? "easy" : i < 4 ? "medium" : "hard",
    i === 4 ? "Which pronoun follows the formal linking-verb rule?" : "Which pronoun completes the sentence?",
    s, options, s.replace("___", options[0]) + " " + reason);
}));

// N82, 5AR and EXW. Contrast forms before nouns with stand-alone forms.
const owners = [
  ["my","mine","I brought ___ compass.","The compass with my initials is ___."],
  ["your","yours","Did you collect ___ certificate?","You won this medal. It is ___."],
  ["her","hers","Rana packed ___ violin.","The violin belongs to Rana. It is ___."],
  ["our","ours","We set up ___ tents.","We paid for that equipment. It is ___."],
  ["their","theirs","The divers checked ___ tanks.","The divers own these fins. They are ___."],
  ["my","mine","I tied ___ shoelaces.","I own the blue boots. The boots are ___."],
  ["your","yours","Please bring ___ notebook tomorrow.","This notebook belongs to you. It is ___."],
  ["her","hers","Leila finished ___ model.","Leila made that model herself. It is ___."],
  ["our","ours","We invited the class to ___ picnic.","We planted this garden. The harvest is ___."],
  ["their","theirs","The actors learned ___ lines.","Those costumes belong to the actors. They are ___."]
];
owners.forEach(([adj, pron, before, alone]) => {
  add(possess, "poss", "easy", "Which form belongs before the noun?", before, [adj, pron],
    "“" + adj + "” is a possessive adjective. It describes the noun that follows.");
  add(possess, "poss", "medium", "Which form completes the sentence?", alone, [pron, adj],
    "“" + pron + "” stands alone in place of a possessive adjective and a noun.");
});
const references = [
  ["The otter held a shell against its chest.","otter","shell","chest"],
  ["The pilots left their bags by the door.","pilots","bags","door"],
  ["A windmill turns its blades in the breeze.","windmill","blades","breeze"],
  ["The dancers finished their routine before the bell.","dancers","bell","routine"],
  ["Each robot has its own battery inside the case.","robot","battery","case"],
  ["The cyclists put their helmets on the bench.","cyclists","helmets","bench"],
  ["The tree lost its leaves during the storm.","tree","leaves","storm"],
  ["The puppies followed their mother into the yard.","puppies","mother","yard"],
  ["The train sounded its horn near the crossing.","train","horn","crossing"],
  ["The artists signed their names below the mural.","artists","names","mural"],
  ["The bakery opened its doors at dawn.","bakery","doors","dawn"],
  ["The players thanked their coach after the match.","players","coach","match"],
  ["The turtle pulled its head into the shell.","turtle","head","shell"],
  ["The bees carried pollen to their hive.","bees","pollen","hive"],
  ["The plane lowered its wheels above the runway.","plane","wheels","runway"]
];
references.forEach(([s, owner, a, b]) => {
  const word = s.match(/\b(its|their)\b/)[0];
  const ex = "“" + word + "” refers to “" + owner + "”, a " + (word === "its" ? "singular" : "plural") + " antecedent.";
  add(possess, "agree", "medium", "What is the antecedent of “" + word + "”?", s, [owner, a, b], ex);
  add(possess, "errors", "hard", "Which word shows ownership and agrees with “" + owner + "”?",
    s.replace(word, "___"), word === "its" ? ["its","it's","their"] : ["their","they're","its"], ex);
});

// QGB and XN5. Keep the same word contrasts as the dictation list.
const spelling = lookup(window.SPELLING, "sp3");
const contrasts = [
  ["desert","dry land","Very little rain falls in this ___.","Dunes stretched across the ___."],
  ["dessert","a sweet course","We shared a slice of pie for ___.","The ___ menu lists ice cream and cake."],
  ["precede","come before","The title page should ___ the first chapter.","In our concert, two short songs ___ the final dance."],
  ["proceed","continue forward","Wait for the green light before you ___.","Passengers may now ___ to gate six."],
  ["immigrate","enter a country to settle","They hope to ___ to Spain and settle there.","People who ___ to our country often learn the local language."],
  ["emigrate","leave a country to settle elsewhere","Many workers chose to ___ from the island.","Why did the family ___ from their homeland?"],
  ["morale","group spirit","The unexpected defeat lowered team ___.","A day off helped raise staff ___."],
  ["moral","a lesson about right and wrong","What ___ does the tale teach?","“Honesty pays” is the ___ of this story."],
  ["conscious","awake or aware","The patient was ___ and answered questions.","I became ___ of a buzzing noise."],
  ["conscience","a sense of right and wrong","My ___ bothered me after I lied.","A clear ___ helped him sleep peacefully."],
  ["affect","influence","How does light ___ plant growth?","Will the delay ___ our plans?","A broken fan could ___ the room temperature."],
  ["effect","a result","The new rule had little ___ on attendance.","The warning had an immediate ___ on the crowd.","One ___ of the storm was a power cut."],
  ["its","belonging to it","The ship raised ___ anchor.","The horse shook ___ mane.","A spider repairs ___ web."],
  ["it's","it is","Look outside because ___ snowing again.","I believe ___ your turn.","Take a coat because ___ cold."],
  ["there","in that place","Leave the package right ___ by the gate.","We arrived ___ before noon.","Is anyone standing over ___?"],
  ["their","belonging to them","The guests hung up ___ coats.","The twins finished ___ project early.","The neighbors painted ___ fence blue."],
  ["they're","they are","I hear ___ planning a surprise.","The kittens hide when ___ scared.","Ask if ___ ready for lunch."],
  ["to","toward or before a verb","Our bus goes ___ the stadium.","I hope ___ learn chess.","Send a copy ___ the editor."],
  ["too","also or excessively","The shelf is ___ high for me.","Can I join the club, ___?","The soup was ___ salty."],
  ["two","the number 2","A bicycle has ___ wheels.","A pair of socks contains ___ socks.","Cut the apple into ___ equal halves." ]
];
const groups = [ [0,1],[2,3],[4,5],[6,7],[8,9],[10,11],[12,13],[14,15,16],[17,18,19] ];
groups.forEach(group => group.forEach(index => {
  const [word, meaning, ...lines] = contrasts[index];
  const options = [word, ...group.filter(i => i !== index).map(i => contrasts[i][0])];
  lines.forEach((s, i) => add(spelling, "choose", i ? "medium" : "easy",
    "Which spelling fits the meaning of this sentence?", s, options.slice(),
    "Here “" + word + "” means " + meaning + "."));
}));

// 5UB. Use the thirteen card meanings from The Wanderer in fresh contexts.
const contexts = [
  ["passage", "craft","destination","slew",
    "The ___ across the sea took six nights from port to port.",
    "Our passage was rough, and the ship rolled for most of the journey.",
    "We booked a ___ to Sicily aboard a ferry.",
    "A month spent sailing between continents"],
  ["craft","passage","destination","trial",
    "The tiny ___ had a mast and room for just two sailors.",
    "A rescue craft pulled alongside us and lowered a rope ladder.",
    "The mechanic lifted the damaged ___ out of the water to fix its hull.",
    "A wooden fishing boat tied to the pier"],
  ["metropolitan","scraggly","impulsive","motley",
    "Skyscrapers and crowded subway stations gave the area a ___ feel.",
    "The metropolitan district has high-rise offices and busy city streets.",
    "The village became a bustling ___ center with towers and train lines.",
    "A neighborhood of high-rise apartments and busy avenues"],
  ["destination","passage","craft","coordination",
    "The last stop on our route, Luxor, was our final ___.",
    "Our destination was the island where we planned to end the trip.",
    "Write the name of the town you are traveling to under “___.”",
    "The port where a journey is meant to end"],
  ["impulsive","metropolitan","extensive","scraggly",
    "Without checking the price, Sami made an ___ purchase.",
    "His impulsive decision came so quickly that he never considered the risks.",
    "It was ___ of me to volunteer before hearing the task.",
    "Buying a pet without considering its care"],
  ["motley","impulsive","metropolitan","trial",
    "A poet, a pilot and a beekeeper made a ___ crew with very different skills.",
    "The motley parade included dancers, robots and a herd of goats.",
    "A ___ assortment of buttons came in every shape, size and color.",
    "A team made up of people with very different backgrounds"],
  ["frets","celebrates","relaxes","jokes",
    "Omar ___ about missing the bus and anxiously checks the clock.",
    "She frets about every test, worrying even when she is well prepared.",
    "Dad hardly sleeps when he ___ about unpaid bills.",
    "Someone worrying all night about tomorrow"],
  ["slew","craft","passage","destination",
    "A ___ of messages filled my inbox in just a minute.",
    "A slew of requests arrived, far too many to answer in one day.",
    "The curious visitors asked a ___ of questions, one after another.",
    "Dozens of invitations arriving together"],
  ["extensive","impulsive","scraggly","trial",
    "The ___ network of trails stretches across the entire country.",
    "The fire caused extensive damage across hundreds of hectares.",
    "After reading hundreds of books, she had ___ knowledge of ships.",
    "A rail system reaching nearly every town"],
  ["trial","metropolitan","scraggly","motley",
    "We did a ___ run to test the engine before the real race.",
    "A trial performance let us practice before opening night.",
    "The baker made a ___ batch to check the recipe before the wedding.",
    "A practice flight before the official launch"],
  ["scraggly","impulsive","trial","metropolitan",
    "The stray had a ___ coat with uneven tufts of fur.",
    "His scraggly beard grew in untidy patches of different lengths.",
    "The hedge looked ___ with ragged branches sticking out at odd angles.",
    "An untrimmed bush with uneven branches"],
  ["coordination","passage","destination","craft",
    "Catching two balls at once takes good hand-eye ___.",
    "Her coordination allowed her arms and legs to move smoothly together.",
    "The drummer developed the ___ to move both hands and feet in rhythm."],
  ["warping","polishing","measuring","protecting",
    "The heat was ___ the flat board, bending both ends upward.",
    "The curved glass was warping my reflection, stretching my face sideways.",
    "Damp air was ___ the door, twisting it until it no longer fit."]
];
const cards = new Map(story.vocab.map(v => [v.w, v.simple]));
const alternatives = {
  celebrates:"Marks a happy occasion.", relaxes:"Rests calmly.", jokes:"Says funny things.",
  polishing:"Making a surface shine.", measuring:"Finding the size.", protecting:"Keeping safe from harm."
};
const meaning = word => cards.get(word) || alternatives[word];
contexts.forEach(([word, a, b, c, first, clue, second, example], i) => {
  const words = [word, a, b, c];
  const ex = word + ": " + meaning(word);
  const ask = (q, options, level) => story.mcq.push([q, options, 0, ex, "", "vocab", level]);
  ask("Complete the sentence: " + first, words.slice(), "Recall");
  ask(clue + " What does “" + word + "” mean here?", words.map(meaning), "Understanding");
  ask("Which word fits the context? " + second, [word, c, a, b], "Application");
  if (example) {
    const options = [0, 2, 5, 8].map(offset => contexts[(i + offset) % 11][7]);
    ask("Which example best illustrates “" + word + "” as used in The Wanderer?", options, "Application");
  }
});
})();
