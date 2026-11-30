// Writing skills. Questions are original, written in the style of the IXL skill named by `code`.
(function () {
const F = "Which transition best completes the text?";
const R = "What relationship does the bold transition show?";
const fill = (s, o, a, ex, tag, lv) => ({ t: "pick", q: F, s, o, a, ex, tag, lv });
const rel = (s, o, a, ex, tag, lv) => ({ t: "pick", q: R, s, o, a, ex, tag, lv });
const mc = (q, o, a, ex, tag, lv) => ({ t: "mc", q, o, a, ex, tag, lv });

window.WRITING = [{
  id: "s1",
  code: "S.1",
  unit: "Writing strategies",
  grade: "Grade 6",
  title: "Transitions with conjunctive adverbs",
  tags: { addition: "Adding ideas", contrast: "Showing contrast", result: "Cause and effect", time: "Time order", example: "Examples, emphasis and comparison" },
  learn: {
    intro: "A conjunctive adverb is a transition that connects two complete ideas and shows how they are related. Choose the one whose meaning matches the relationship between the sentences.",
    rules: [
      ["Adding ideas", "The second idea adds more information to the first.", "also, besides, furthermore, in addition, moreover"],
      ["Showing contrast", "The second idea is different from, or surprising after, the first.", "however, instead, nevertheless, on the other hand, otherwise, still"],
      ["Cause and effect", "The second idea is a result of the first.", "accordingly, as a result, consequently, therefore, thus"],
      ["Time order", "The second idea happens before, after or at the same time as the first.", "afterward, finally, meanwhile, next, subsequently, then"],
      ["Examples, emphasis and comparison", "The second idea gives an example, stresses a point or shows something similar.", "for example, for instance, in fact, indeed, likewise, similarly"]
    ],
    pairsTitle: "Transitions in action",
    pairsCols: ["Transition", "Example"],
    pairs: [
      ["moreover", "The hotel is near the beach. Moreover, it has a pool."],
      ["however", "The soup smelled good. However, it was too salty."],
      ["instead", "We didn't take a taxi. Instead, we walked."],
      ["therefore", "The shop was closed. Therefore, we went home."],
      ["as a result", "Huda practised daily. As a result, her playing improved."],
      ["meanwhile", "Mom made tea. Meanwhile, Dad read the news."],
      ["finally", "We mixed, baked and cooled the cake. Finally, we ate it."],
      ["for example", "Some birds can't fly. For example, ostriches stay on the ground."],
      ["similarly", "Owls hunt at night. Similarly, bats are active after dark."]
    ],
    tricky: [
      ["Starting a new sentence", "Put a full stop after the first sentence, start the next with the transition, and add a comma after it.", "It was late. Therefore, we went to bed."],
      ["Joining two sentences into one", "Put a semicolon before the transition and a comma after it. A comma alone is not enough.", "It was late; therefore, we went to bed."],
      ["In the middle of a sentence", "Put commas on both sides of the transition.", "The test, however, was easier than we expected."],
      ["Meanwhile is not then", "Meanwhile means at the same time. Then and afterward mean later.", "I cooked. Meanwhile, my sister cleaned."],
      ["Instead is not however", "Instead replaces one action with another. However just shows a difference.", "We didn't drive. Instead, we walked."],
      ["Otherwise warns", "Otherwise tells what will happen if something is not done.", "Study tonight. Otherwise, the quiz will be hard."]
    ],
    mistakes: [
      "Choosing a transition because it sounds formal, not because its meaning fits.",
      "Joining two sentences with only a comma: write a semicolon before the transition.",
      "Forgetting the comma after the transition.",
      "Using therefore when the second idea is a surprise, not a result."
    ]
  },
  qs: [
    fill("Mariam studied every evening for a week. ___, she earned the highest score in her class.", ["Meanwhile", "As a result", "For example", "However"], 1, "Her high score was the result of studying, so As a result fits.", "result", "easy"),
    fill("The museum was crowded on Friday. ___, we decided to visit on Saturday morning.", ["Therefore", "For instance", "Similarly", "In addition"], 0, "Visiting on Saturday was a result of the crowd, so Therefore fits.", "result", "easy"),
    fill("Omar loves playing football. ___, he enjoys swimming at the club on weekends.", ["In addition", "Consequently", "For example", "Nevertheless"], 0, "The second sentence adds another thing Omar enjoys, so In addition fits.", "addition", "easy"),
    fill("The weather forecast said it would be sunny. ___, it rained all afternoon.", ["However", "Furthermore", "Therefore", "For instance"], 0, "The rain is the opposite of what was expected, so However shows the contrast.", "contrast", "easy"),
    fill("Many animals can live in the desert. ___, camels can travel for days without drinking water.", ["For example", "Nevertheless", "Meanwhile", "Consequently"], 0, "Camels are an example of a desert animal, so For example fits.", "example", "easy"),
    fill("Dad started cooking the rice. ___, Nour set the table for dinner.", ["Meanwhile", "Therefore", "For example", "However"], 0, "Both things happened at the same time, so Meanwhile fits.", "time", "easy"),
    fill("Salma forgot her umbrella at home. ___, she got soaked on her way to school.", ["Consequently", "Furthermore", "For instance", "Meanwhile"], 0, "Getting soaked was the result of forgetting the umbrella.", "result", "easy"),
    fill("Reading every day builds your vocabulary. ___, it can improve your writing.", ["Moreover", "Nevertheless", "Instead", "Meanwhile"], 0, "The second sentence adds another benefit of reading, so Moreover fits.", "addition", "easy"),
    fill("The team practised hard all season. ___, they lost the final match.", ["Nevertheless", "Therefore", "Furthermore", "For example"], 0, "Losing is surprising after all that practice, so Nevertheless shows the contrast.", "contrast", "medium"),
    fill("First, we packed our bags. ___, we drove to the train station.", ["Then", "However", "For instance", "Moreover"], 0, "Driving happened after packing, so Then shows time order.", "time", "easy"),
    fill("Some fruits are rich in vitamin C. ___, oranges and guavas are excellent sources.", ["For instance", "Consequently", "Nevertheless", "Meanwhile"], 0, "Oranges and guavas are examples of fruits rich in vitamin C.", "example", "easy"),
    fill("The road to Aswan was closed for repairs. ___, the bus took a longer route.", ["Thus", "Moreover", "For example", "Similarly"], 0, "The longer route was the result of the closed road, so Thus fits.", "result", "medium"),
    fill("Youssef did not want to watch a movie. ___, he read a book about ancient Egypt.", ["Instead", "Furthermore", "Consequently", "For example"], 0, "Reading replaced watching a movie, so Instead fits.", "contrast", "medium"),
    fill("Lions hunt in groups. ___, wolves work together to catch their prey.", ["Similarly", "However", "Therefore", "Meanwhile"], 0, "Wolves do something like lions, so Similarly shows the comparison.", "example", "medium"),
    fill("The library closes at six o'clock. ___, you should return your books before then.", ["Therefore", "Similarly", "However", "For instance"], 0, "Returning books early is the result of the closing time, so Therefore fits.", "result", "easy"),
    fill("We visited the pyramids in the morning. ___, we had lunch near the Nile.", ["Afterward", "Nevertheless", "For example", "Moreover"], 0, "Lunch came after the visit, so Afterward shows time order.", "time", "easy"),
    fill("Plastic bags can harm sea turtles. ___, they take hundreds of years to break down.", ["Furthermore", "Instead", "Meanwhile", "For instance"], 0, "The second sentence adds another problem with plastic bags.", "addition", "medium"),
    fill("Hana was nervous before her speech. ___, she spoke clearly and confidently.", ["Still", "Therefore", "Furthermore", "For example"], 0, "Speaking confidently is surprising after feeling nervous, so Still shows the contrast.", "contrast", "medium"),
    fill("Wear your helmet when you ride your bike. ___, you could be badly hurt if you fall.", ["Otherwise", "Similarly", "Meanwhile", "For instance"], 0, "Otherwise tells what could happen if you don't wear a helmet.", "contrast", "hard"),
    fill("The scientists tested the water many times. ___, they shared their results with the public.", ["Finally", "However", "For example", "Similarly"], 0, "Sharing the results was the last step, so Finally fits.", "time", "medium"),
    fill("Ahmed is more than a good chess player. ___, he won the national youth championship last year.", ["In fact", "Meanwhile", "However", "Otherwise"], 0, "In fact stresses how good Ahmed is with a strong detail.", "example", "medium"),
    fill("The new phone was very expensive. ___, many people waited in line to buy it.", ["Nevertheless", "Consequently", "For instance", "Similarly"], 0, "People buying it despite the high price is a contrast, so Nevertheless fits.", "contrast", "medium"),
    fill("The concert ended late at night. ___, the streets around the stadium were full of traffic.", ["Consequently", "For example", "Instead", "Similarly"], 0, "The traffic was a result of the concert ending, so Consequently fits.", "result", "medium"),
    fill("Cats sleep for many hours each day. ___, some cats sleep for up to sixteen hours.", ["Indeed", "However", "Meanwhile", "Otherwise"], 0, "Indeed adds emphasis by giving a striking detail that supports the first sentence.", "example", "medium"),
    fill("The class planted seeds in March. ___, they watered the garden every morning.", ["Subsequently", "Nevertheless", "For instance", "Similarly"], 0, "Subsequently means after that, so it shows time order.", "time", "hard"),
    rel("It was very cold outside. **However**, the children played in the park.", ["addition", "contrast", "time order", "cause and effect"], 1, "However shows that the second idea is different from what you might expect.", "contrast", "easy"),
    rel("Leila finished her homework. **Then**, she called her grandmother.", ["contrast", "example", "time order", "addition"], 2, "Then tells what happened next.", "time", "easy"),
    rel("The river flooded the fields. **Consequently**, the crops were ruined.", ["cause and effect", "contrast", "addition", "time order"], 0, "The ruined crops were the effect of the flood.", "result", "easy"),
    rel("Our school has a big library. **Moreover**, it has a modern science lab.", ["contrast", "addition", "cause and effect", "example"], 1, "Moreover adds another good thing about the school.", "addition", "easy"),
    rel("Many birds travel long distances in winter. **For example**, storks fly south to Africa.", ["example", "contrast", "time order", "cause and effect"], 0, "Storks are an example of birds that travel in winter.", "example", "easy"),
    rel("Karim missed the bus. **As a result**, he was late for class.", ["addition", "time order", "cause and effect", "contrast"], 2, "Being late was the result of missing the bus.", "result", "easy"),
    rel("The test was difficult. **Nevertheless**, most students passed.", ["cause and effect", "contrast", "addition", "example"], 1, "Passing a difficult test is unexpected, so Nevertheless shows contrast.", "contrast", "medium"),
    rel("Mona painted the walls. **Meanwhile**, her brother fixed the door.", ["contrast", "cause and effect", "example", "time order"], 3, "Meanwhile shows two things happening at the same time.", "time", "medium"),
    rel("The beach is beautiful. **Besides**, it is close to our hotel.", ["addition", "contrast", "time order", "cause and effect"], 0, "Besides adds another reason to like the beach.", "addition", "medium"),
    rel("Tigers are strong swimmers. **Similarly**, jaguars often hunt in rivers.", ["comparison", "contrast", "cause and effect", "time order"], 0, "Similarly shows that jaguars are like tigers.", "example", "medium"),
    rel("We had no eggs left. **Thus**, we could not bake the cake.", ["addition", "example", "cause and effect", "time order"], 2, "Not baking the cake was the result of having no eggs.", "result", "medium"),
    rel("The plan sounded easy. **On the other hand**, it would take a lot of time.", ["contrast", "addition", "example", "time order"], 0, "On the other hand introduces a different side of the plan.", "contrast", "medium"),
    rel("The bakery sells fresh bread. **In addition**, it makes delicious pastries.", ["time order", "addition", "contrast", "cause and effect"], 1, "In addition adds another thing the bakery offers.", "addition", "easy"),
    rel("We read the chapter. **Next**, we answered the questions at the end.", ["cause and effect", "addition", "time order", "contrast"], 2, "Next shows what came after reading.", "time", "easy"),
    rel("The Sahara is extremely dry. **In fact**, some parts get almost no rain for years.", ["emphasis", "contrast", "time order", "cause and effect"], 0, "In fact strengthens the first idea with a striking detail.", "example", "hard"),
    mc("Which sentence is punctuated correctly?", ["I wanted to go swimming; however, the pool was closed.", "I wanted to go swimming, however the pool was closed.", "I wanted to go swimming however, the pool was closed.", "I wanted to go swimming; however the pool was closed."], 0, "Joining two sentences needs a semicolon before the transition and a comma after it.", "contrast", "hard"),
    mc("Which sentence is punctuated correctly?", ["Sara loves art, therefore she joined the drawing club.", "Sara loves art. Therefore, she joined the drawing club.", "Sara loves art therefore, she joined the drawing club.", "Sara loves art. Therefore she, joined the drawing club."], 1, "When the transition starts a new sentence, it needs a comma after it.", "result", "hard"),
    mc("Which transition shows that the next sentence gives an example?", ["For instance", "Therefore", "Meanwhile", "However"], 0, "For instance introduces an example.", "example", "medium"),
    mc("Which transition shows a contrast?", ["Furthermore", "Nevertheless", "Consequently", "Then"], 1, "Nevertheless shows that something happens despite the first idea.", "contrast", "easy"),
    mc("Which transition shows a result?", ["Accordingly", "Similarly", "Meanwhile", "For example"], 0, "Accordingly means as a result.", "result", "hard"),
    mc("Which transition shows that two things happen at the same time?", ["Moreover", "Therefore", "Meanwhile", "Instead"], 2, "Meanwhile means at the same time.", "time", "medium"),
    fill("The scientists expected the experiment to fail. ___, it worked perfectly on the first try.", ["Instead", "Accordingly", "Furthermore", "Likewise"], 0, "The success replaced the failure they expected, so Instead fits.", "contrast", "hard"),
    mc("Which sentence uses a transition correctly?", ["It was raining; therefore, we stayed inside.", "It was raining; however, we stayed inside.", "It was raining; for example, we stayed inside.", "It was raining; similarly, we stayed inside."], 0, "Staying inside was the result of the rain, so therefore is correct.", "result", "hard"),
    mc("Which sentence uses a transition correctly?", ["Ali is tall; furthermore, his brother is short.", "Ali is tall; however, his brother is short.", "Ali is tall; therefore, his brother is short.", "Ali is tall; for instance, his brother is short."], 1, "Tall and short are opposites, so a contrast transition like however is correct.", "contrast", "hard"),
    fill("The Nile is the longest river in Africa. ___, it provides water for millions of people in Egypt and Sudan.", ["Moreover", "However", "Instead", "Otherwise"], 0, "The second sentence adds another important fact about the Nile.", "addition", "medium")
  ]
}];
})();
