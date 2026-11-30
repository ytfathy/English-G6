// Reading skills. Questions are original, written in the style of the IXL skill named by `code`.
(function () {
const Q = "What is the author's purpose?";
const M = "What is the author's main purpose?";
const P3 = ["to inform", "to persuade", "to entertain"];
const ap = (s, o, a, ex, tag, lv) => ({ t: "pick", q: Q, s, o, a, ex, tag, lv });
const gp = (s, a, ex, tag, lv) => ({ t: "pick", q: M, s, o: P3, a, ex, tag, lv });
const mc = (q, o, a, ex, tag, lv, s) => ({ t: s ? "pick" : "mc", q, s, o, a, ex, tag, lv });

window.READSKILLS = [{
  id: "c1",
  code: "C.1",
  unit: "Reading strategies",
  grade: "Grade 6",
  title: "Identify the author's purpose",
  tags: { inform: "To inform", persuade: "To persuade", entertain: "To entertain", types: "Kinds of texts", clues: "Clue words" },
  learn: {
    intro: "The author's purpose is the reason an author writes a text. Remember PIE: authors write to Persuade, to Inform or to Entertain. Ask yourself: what does the author want me to do, know or feel?",
    rules: [
      ["To persuade", "The author wants you to believe something or do something. Look for opinions, strong words and commands.", "should, must, best, never miss, vote, buy, join, try it today"],
      ["To inform", "The author wants to teach you facts or explain how something works or how to do something. Look for facts, numbers, dates and steps.", "is located, was built in, scientists found, first, next, then"],
      ["To entertain", "The author wants you to enjoy the text, laugh, feel excited or wonder what happens next. Look for characters, events, humour and imagination.", "once upon a time, suddenly, a talking animal, a funny mistake"]
    ],
    pairsTitle: "Kinds of texts and their usual purpose",
    pairsCols: ["Kind of text", "Usual purpose"],
    pairs: [["advertisement", "to persuade"], ["speech asking for votes", "to persuade"], ["letter asking for a change", "to persuade"], ["encyclopedia entry", "to inform"], ["news report", "to inform"], ["recipe or instructions", "to inform"], ["textbook chapter", "to inform"], ["short story or novel", "to entertain"], ["comic or joke", "to entertain"], ["fairy tale or fable", "to entertain"]],
    tricky: [
      ["Facts can persuade", "A persuasive text often uses facts as reasons. Look at the ending: does the author ask you to do or believe something?", "Spiders eat harmful insects. Next time, leave them alone!"],
      ["Instructions inform", "How-to texts teach you steps, so their purpose is to inform.", "First, fold the paper in half."],
      ["Stories with lessons", "Fables teach a lesson, but they are still stories written mainly to entertain.", "a fox who tricks a crow"],
      ["Choose the main purpose", "A text can do more than one thing. Choose the purpose of the text as a whole, not of one sentence.", "an article full of facts that ends with Recycle today!"]
    ],
    mistakes: [
      "Choosing to inform just because the text contains facts, even when it ends by telling you what to do.",
      "Choosing to entertain for any interesting text: facts can be interesting and still inform.",
      "Forgetting that ads, slogans and speeches almost always persuade.",
      "Looking at one sentence instead of the whole text."
    ]
  },
  qs: [
    ap("The Nile River is about 6,650 kilometres long. It flows through eleven countries before it reaches the Mediterranean Sea in Egypt.", ["to inform readers about the Nile River", "to persuade readers to visit Egypt", "to entertain readers with a story about a boat trip"], 0, "The text gives facts about the Nile's length and route.", "inform", "easy"),
    ap("Honeybees communicate by dancing. A bee that finds flowers returns to the hive and moves in a special pattern that shows the other bees which way to fly.", ["to persuade readers to protect bees", "to inform readers about how bees communicate", "to entertain readers with a tale about a dancing bee"], 1, "The text explains facts about how bees share information.", "inform", "easy"),
    ap("The Great Pyramid of Giza was built more than 4,500 years ago. For thousands of years, it was the tallest structure made by people.", ["to entertain readers with a story about a pharaoh", "to persuade readers to study history", "to inform readers about the Great Pyramid"], 2, "The text gives facts and dates about the pyramid.", "inform", "easy"),
    ap("Volcanoes form where hot, melted rock called magma rises through cracks in Earth's crust. When pressure builds up, the magma can burst out as lava.", ["to inform readers about how volcanoes form", "to persuade readers to stay away from volcanoes", "to entertain readers with an exciting adventure"], 0, "The text explains a scientific process.", "inform", "easy"),
    ap("To make a paper boat, fold a sheet of paper in half. Then fold the top corners down to form a triangle, and open the bottom to shape the boat.", ["to entertain readers with a story about sailing", "to inform readers about how to make a paper boat", "to persuade readers to buy origami paper"], 1, "How-to steps teach the reader, so the purpose is to inform.", "inform", "medium"),
    ap("Camels store fat, not water, in their humps. When food is hard to find, their bodies turn the fat into energy.", ["to persuade readers to ride camels", "to entertain readers with a funny camel story", "to inform readers about camels' humps"], 2, "The text corrects a common idea with facts.", "inform", "easy"),
    ap("In 1969, astronaut Neil Armstrong became the first person to walk on the Moon. Hundreds of millions of people watched the event on television.", ["to inform readers about the first Moon landing", "to persuade readers to become astronauts", "to entertain readers with a science-fiction story"], 0, "The text reports a real event with a date and facts.", "inform", "easy"),
    ap("The school library is open from 9 a.m. to 5 p.m., Sunday through Thursday. Students may borrow up to three books for two weeks.", ["to persuade students to read more books", "to inform students about library rules and hours", "to entertain students with a library mystery"], 1, "The text gives information about times and rules.", "inform", "medium"),
    ap("Olive trees can live for hundreds of years. Their fruit is pressed to make olive oil, which is used in cooking all around the Mediterranean.", ["to entertain readers with a story about a farmer", "to persuade readers to eat more olives", "to inform readers about olive trees"], 2, "The text shares facts about olive trees and their uses.", "inform", "medium"),
    ap("Sea turtles often return to the same beach where they hatched to lay their own eggs, sometimes after swimming thousands of kilometres.", ["to inform readers about sea turtles' journeys", "to persuade readers to clean the beach", "to entertain readers with a turtle's adventure"], 0, "The text gives a fact about turtle behaviour.", "inform", "medium"),
    ap("Every student should bring a reusable water bottle to school. Plastic bottles fill our bins and harm the oceans. Make the switch today!", ["to inform readers about how plastic is made", "to persuade students to use reusable bottles", "to entertain readers with a story about the ocean"], 1, "Should and Make the switch today show the author wants students to act.", "persuade", "easy"),
    ap("Our town needs a new public park. Children have nowhere safe to play, and a park would bring families together. Please vote yes on Saturday!", ["to entertain readers with a story about a park", "to inform readers about the history of the town", "to persuade readers to vote for a new park"], 2, "The author gives reasons and asks readers to vote yes.", "persuade", "easy"),
    ap("Fresh Fruit Juice Bar has the coolest drinks in Alexandria! Stop by after school and try our famous mango smoothie. You won't regret it!", ["to persuade readers to visit the juice bar", "to inform readers about how smoothies are made", "to entertain readers with a funny story"], 0, "This is an advertisement that tries to get customers.", "persuade", "easy"),
    ap("Homework should be limited to one hour a night. Students need time to rest, play sports and spend time with their families.", ["to inform readers about how much homework students get", "to persuade readers that homework should be limited", "to entertain readers with a story about a tired student"], 1, "Should be limited states an opinion supported by reasons.", "persuade", "medium"),
    ap("If you visit only one museum this year, make it the Egyptian Museum. Nowhere else can you stand so close to the treasures of the pharaohs.", ["to inform readers about when the museum opened", "to entertain readers with a museum mystery", "to persuade readers to visit the Egyptian Museum"], 2, "Make it the Egyptian Museum urges readers to go.", "persuade", "medium"),
    ap("Turn off the lights when you leave a room. It saves electricity, lowers your family's bills and helps protect our planet.", ["to persuade readers to save electricity", "to inform readers about how light bulbs work", "to entertain readers with a story about a dark room"], 0, "The author tells readers what to do and gives reasons.", "persuade", "easy"),
    ap("Reading for twenty minutes a day is the best habit you can build. Readers learn more words, think more clearly and write better. Pick up a book tonight!", ["to entertain readers with a favourite story", "to persuade readers to read every day", "to inform readers about how books are printed"], 1, "The best habit and Pick up a book tonight push readers to act.", "persuade", "easy"),
    ap("Our school should start a robotics club. Robotics teaches teamwork and problem solving, skills that every future engineer needs.", ["to inform readers about the parts of a robot", "to entertain readers with a robot adventure", "to persuade readers that the school needs a robotics club"], 2, "Should start a club is an opinion supported by reasons.", "persuade", "medium"),
    ap("Don't miss the Grade 6 bake sale this Thursday! Every cookie you buy helps pay for our class trip to Luxor.", ["to persuade readers to buy at the bake sale", "to inform readers about how cookies are baked", "to entertain readers with a story about Luxor"], 0, "Don't miss and every cookie you buy encourage readers to come and buy.", "persuade", "easy"),
    ap("Mr. Fluffles the cat was sure the goldfish was laughing at him. Every morning he planned his revenge, and every morning he fell into the bathtub instead.", ["to inform readers about how cats catch fish", "to entertain readers with a funny story about a cat", "to persuade readers to keep cats away from fish"], 1, "The funny character and events are meant to make readers laugh.", "entertain", "easy"),
    ap("The old lighthouse keeper heard a knock at midnight. When he opened the door, no one was there, only a trail of wet footprints leading back into the sea.", ["to persuade readers to visit a lighthouse", "to inform readers about how lighthouses work", "to entertain readers with a mysterious story"], 2, "The suspense makes readers wonder what happens next.", "entertain", "easy"),
    ap("Zainab's grandmother's soup was so spicy that, after one spoonful, Zainab's ears started to whistle like a kettle.", ["to entertain readers with a funny description", "to inform readers about spicy foods", "to persuade readers to try spicy soup"], 0, "Ears whistling like a kettle is an amusing exaggeration.", "entertain", "easy"),
    ap("As the spaceship landed on the purple planet, Captain Rania pressed her face against the window. Three tiny creatures were waving tiny flags.", ["to inform readers about life on other planets", "to entertain readers with a space adventure", "to persuade readers to study space"], 1, "An imaginary planet and creatures make this an entertaining story.", "entertain", "easy"),
    ap("Once upon a time, a clever fox tricked a crow into singing so that the crow would drop the cheese it was holding in its beak.", ["to persuade readers to feed crows", "to inform readers about what foxes eat", "to entertain readers with a story about a fox and a crow"], 2, "This is a fable. It teaches a lesson, but it is a story written mainly to entertain.", "entertain", "medium"),
    ap("Karim's new sneakers squeaked so loudly in the silent exam hall that even the teacher started to giggle.", ["to entertain readers with a funny moment", "to persuade readers to buy quiet shoes", "to inform readers about exam rules"], 0, "The embarrassing, funny moment is meant to amuse readers.", "entertain", "easy"),
    ap("The dragon sneezed, and suddenly the whole village was covered in glitter instead of fire.", ["to inform readers about dragons", "to entertain readers with a silly fantasy story", "to persuade readers to be careful with fire"], 1, "A glitter-sneezing dragon is imaginary and funny.", "entertain", "easy"),
    ap("Lost in the busy market, Omar followed the smell of fresh bread and found, to his surprise, a talking donkey selling baskets.", ["to persuade readers to shop at the market", "to inform readers about markets in Egypt", "to entertain readers with an imaginative story"], 2, "A talking donkey shows this is an imaginative story.", "entertain", "medium"),
    ap("The robot was supposed to clean the house, but it decided it would rather dance. By noon, the living room had become a disco.", ["to entertain readers with a funny robot story", "to inform readers about how robots clean", "to persuade readers to buy a robot"], 0, "The robot's silly choice is meant to amuse readers.", "entertain", "medium"),
    gp("Crocodiles have been on Earth for more than 200 million years.", 0, "This sentence states a fact.", "inform", "easy"),
    gp("Join the swim team now! It's the best way to stay fit and make new friends.", 1, "Join now and the best way try to convince readers.", "persuade", "easy"),
    gp("The penguin slipped on the ice, slid across the pond and landed in a bucket of fish, looking very pleased with himself.", 2, "The funny scene is meant to make readers smile.", "entertain", "easy"),
    gp("Water boils at 100 degrees Celsius at sea level.", 0, "This sentence states a scientific fact.", "inform", "easy"),
    gp("Everyone should learn first aid. One day, you might save a life.", 1, "Should learn shows the author wants readers to do something.", "persuade", "medium"),
    gp("The tiny mouse wore a tiny crown and gave orders to all the cats in the palace.", 2, "A mouse ruling cats is imaginative and amusing.", "entertain", "easy"),
    gp("Aswan is a city in southern Egypt, on the east bank of the Nile.", 0, "The sentence gives facts about a place.", "inform", "easy"),
    gp("You deserve the softest pillow in the world. Buy a CloudRest pillow today!", 1, "Buy today is a clear sign of an advertisement.", "persuade", "easy"),
    gp("When the clock struck thirteen, every toy in the shop came to life.", 2, "Toys coming to life is the start of a story.", "entertain", "medium"),
    gp("A healthy breakfast gives you energy to focus in class, so never skip it!", 1, "Never skip it tells readers what to do.", "persuade", "medium"),
    gp("Mercury is the planet closest to the Sun.", 0, "This sentence states a fact.", "inform", "easy"),
    gp("Uncle Sami's jokes were so bad that even the parrot rolled its eyes.", 2, "The exaggeration is meant to make readers laugh.", "entertain", "easy"),
    mc("Which of these texts was most likely written to persuade?", ["an advertisement for a new phone", "an encyclopedia article about whales", "a comic about a talking dog", "a science textbook chapter"], 0, "Advertisements try to get people to buy something.", "types", "hard"),
    mc("Which of these texts was most likely written to entertain?", ["a train timetable", "a mystery novel", "a recipe card", "a news report about the weather"], 1, "Novels tell stories for readers to enjoy.", "types", "easy"),
    mc("Which of these texts was most likely written to inform?", ["a fairy tale", "a speech asking for votes", "a joke book", "an encyclopedia entry about volcanoes"], 3, "Encyclopedia entries give facts.", "types", "easy"),
    mc("A news report about a football match tells who won and how many goals were scored. What is its main purpose?", P3, 0, "News reports give readers facts about events.", "types", "medium"),
    mc("Which sentence gives the strongest clue that the author is trying to persuade?", ["The museum opens at nine o'clock.", "You must see this amazing exhibit before it closes!", "The exhibit has fifty paintings.", "The paintings were made in 1920."], 1, "Must and amazing are persuasive words that urge readers to act.", "clues", "hard"),
    mc("Which sentence gives the strongest clue that the author is trying to entertain?", ["Giraffes are the tallest land animals.", "Vote for Laila for class president!", "The giraffe tried to hide behind a lamp post, but its neck gave it away.", "Giraffes eat leaves from acacia trees."], 2, "A giraffe hiding behind a lamp post is a funny, imaginative scene.", "clues", "hard"),
    mc("Which word in this sentence is the best clue that the author wants to persuade?", ["should", "new", "science", "club"], 0, "Should tells readers what the author thinks they ought to do.", "clues", "hard", "You should definitely try the new science club."),
    mc(M, ["to persuade readers to leave spiders alone", "to inform readers about different kinds of spiders", "to entertain readers with a scary spider story"], 0, "The text uses facts as reasons, then tells readers what to do. Its main purpose is to persuade.", "persuade", "hard", "Many people think spiders are scary. However, most spiders are harmless to humans, and they help us by eating insects that spread disease. Next time you see a spider, leave it alone. It is working for you!"),
    mc(M, ["to persuade readers to stop snorkelling", "to entertain readers with a story about a class trip", "to inform readers about how crabs pinch"], 1, "This personal story is told so readers enjoy the trip and the funny moment.", "entertain", "hard", "Our class trip to the Red Sea was the best day of the year. We snorkelled among bright fish, and Hassan screamed when a crab pinched his toe!"),
    mc("Why do authors of advertisements often use words like best, amazing and must-have?", ["to persuade readers to buy something", "to inform readers about history", "to entertain readers with a story", "to explain how to make something"], 0, "These strong, positive words try to convince readers to buy.", "clues", "hard")
  ]
}];
})();
