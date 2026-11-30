// Grammar skills. Questions are original, written in the style of the IXL skill named by `code`.
// Types: "cp" = is the bold word common or proper; "pick" = choose a word from the sentence; "mc" = multiple choice.
(function () {
const CP = "Is the bold word a common noun or a proper noun?";
const P = "Which word in this sentence is a proper noun?";
const C = "Which word in this sentence is a common noun?";
const cp = (s, a, ex, tag, lv) => ({ t: "cp", q: CP, s, o: ["common noun", "proper noun"], a: a === "c" ? 0 : 1, ex, tag, lv });
const pk = (q, s, o, a, ex, tag, lv) => ({ t: "pick", q, s, o, a, ex, tag, lv });
const mc = (q, o, a, ex, tag, lv) => ({ t: "mc", q, o, a, ex, tag, lv });

window.GRAMMAR = [{
  id: "hh1",
  code: "HH.1",
  unit: "Nouns",
  grade: "Grade 6",
  title: "Identify common and proper nouns",
  tags: { people: "People, pets and titles", places: "Places", time: "Days, months and holidays", things: "Groups, books and languages", tricky: "Tricky cases" },
  learn: {
    intro: "A noun names a person, place, thing or idea. Every noun is either common or proper.",
    rules: [
      ["Common noun", "A general name for any person, place, thing or idea. It starts with a small letter unless it begins a sentence.", "teacher, city, river, month, dog, holiday"],
      ["Proper noun", "The name of one particular person, place, thing or idea. It always starts with a capital letter.", "Mr. Ali, Cairo, Nile River, October, Rex, Eid al-Fitr"]
    ],
    pairs: [["girl", "Salma"], ["teacher", "Ms. Farah"], ["city", "Alexandria"], ["river", "Nile River"], ["sea", "Red Sea"], ["day", "Friday"], ["month", "September"], ["holiday", "Eid al-Adha"], ["planet", "Mars"], ["language", "Arabic"], ["book", "Charlotte's Web"], ["museum", "Egyptian Museum"]],
    tricky: [
      ["Names with more than one word", "Each important word is capitalized, and the whole name is one proper noun.", "Great Pyramid of Giza, Red Sea, President Lincoln"],
      ["Family words", "A family word is proper when it is used as a name, and common after words like my, his or her.", "Can you help me, Mom? (proper) · My mom is a pilot. (common)"],
      ["Titles", "A title is proper when it comes before a name, and common when it is used alone.", "Doctor Samy (proper) · the doctor (common)"],
      ["Seasons and directions", "Seasons and compass directions are common nouns.", "summer, winter · drive north"],
      ["Subjects and languages", "School subjects are common nouns, but languages are proper nouns.", "math, science (common) · English, French (proper)"],
      ["First word of a sentence", "A capital letter at the start of a sentence does not make a word proper.", "Teachers wear badges. (common)"]
    ],
    mistakes: [
      "Thinking every capitalized word is a proper noun, even the first word of a sentence.",
      "Splitting a long name: Nile River is one proper noun, not a proper noun plus a common noun.",
      "Capitalizing seasons: write summer, not Summer.",
      "Forgetting to capitalize days, months, holidays and languages."
    ]
  },
  qs: [
    cp("My **cousin** lives near the Red Sea.", "c", "Cousin is a general word for a family member, so it is a common noun.", "people", "easy"),
    cp("We visited **Luxor** during the winter break.", "p", "Luxor is the name of one particular city, so it is a proper noun.", "places", "easy"),
    cp("The **museum** opens at nine o'clock.", "c", "Museum could mean any museum, so it is a common noun.", "places", "easy"),
    cp("Our class read a story about **Amelia Earhart**.", "p", "Amelia Earhart is the name of one particular person.", "people", "easy"),
    cp("Her **dog** sleeps under the kitchen table.", "c", "Dog names any dog, so it is a common noun.", "people", "easy"),
    cp("The cat's name is **Whiskers**.", "p", "Whiskers is the name of one particular pet.", "people", "easy"),
    cp("We swim at the **beach** every Friday.", "c", "Beach could be any beach, so it is a common noun.", "places", "easy"),
    cp("The **Nile River** flows north into the Mediterranean Sea.", "p", "Nile River names one particular river. Both words are part of the name.", "places", "easy"),
    cp("My favorite **month** is the one with my birthday in it.", "c", "Month is a general word, so it is a common noun.", "time", "easy"),
    cp("School starts again in **September**.", "p", "September is the name of a particular month. Months are proper nouns.", "time", "easy"),
    cp("**Saturday** is the busiest day at the market.", "p", "Saturday is the name of a particular day. Days of the week are proper nouns.", "time", "easy"),
    cp("The **planet** closest to the sun is Mercury.", "c", "Planet is a general word. Mercury is the proper noun in this sentence.", "things", "easy"),
    cp("Scientists sent a rover to **Mars**.", "p", "Mars is the name of one particular planet.", "things", "easy"),
    cp("Ms. Farah teaches our **science** class.", "c", "School subjects such as science and math are common nouns.", "tricky", "medium"),
    cp("We are learning **French** this year.", "p", "French is a language. Languages are always proper nouns.", "tricky", "medium"),
    cp("Grandpa told us a funny story at **dinner**.", "c", "Dinner is a general word for a meal, so it is a common noun.", "things", "easy"),
    cp("We celebrate **Eid al-Fitr** with our whole family.", "p", "Eid al-Fitr is the name of a particular holiday.", "time", "medium"),
    cp("The **holiday** begins on Thursday evening.", "c", "Holiday could mean any holiday, so it is a common noun.", "time", "easy"),
    cp("My brother plays for the **Cairo Falcons** basketball team.", "p", "Cairo Falcons is the name of one particular team.", "things", "medium"),
    cp("The **team** practices after school.", "c", "Team is a general word, so it is a common noun.", "things", "easy"),
    cp("**Mom** said we could bake cookies tonight.", "p", "Here Mom is used as a name for one particular person, so it is a proper noun.", "tricky", "hard"),
    cp("My **mom** works at a hospital.", "c", "After the word my, mom is a general family word, so it is a common noun.", "tricky", "hard"),
    cp("**President Lincoln** gave a famous speech at Gettysburg.", "p", "A title before a name is part of the proper noun.", "people", "medium"),
    cp("The **president** of the club called a meeting.", "c", "Used alone, without a name, president is a common noun.", "people", "medium"),
    cp("In the **summer**, our family travels to Alexandria.", "c", "Seasons are common nouns, so summer starts with a small letter.", "tricky", "medium"),
    pk(P, "The children watched the sunset over the Sahara.", ["children", "sunset", "Sahara", "watched"], 2, "Sahara is the name of one particular desert.", "places", "easy"),
    pk(P, "My uncle packed sandwiches for the trip to Aswan.", ["uncle", "sandwiches", "trip", "Aswan"], 3, "Aswan is the name of a particular city. Uncle, sandwiches and trip are common nouns.", "places", "easy"),
    pk(C, "Leila visited a bakery in Paris.", ["Leila", "bakery", "Paris", "visited"], 1, "Bakery is a general word. Leila and Paris are proper nouns, and visited is a verb.", "places", "easy"),
    pk(P, "The students wrote letters to an astronaut at NASA.", ["students", "letters", "astronaut", "NASA"], 3, "NASA is the name of a particular organization.", "things", "medium"),
    pk(C, "Doctor Hassan examined the patient on Tuesday.", ["Hassan", "patient", "Tuesday", "examined"], 1, "Patient is a general word. Hassan and Tuesday are proper nouns.", "people", "easy"),
    pk(P, "Our library has a new copy of Charlotte's Web.", ["library", "copy", "Charlotte's Web", "new"], 2, "Charlotte's Web is the title of a particular book.", "things", "medium"),
    pk(C, "Mount Everest is the tallest mountain on Earth.", ["Mount Everest", "mountain", "Earth", "tallest"], 1, "Mountain is a general word. Mount Everest and Earth are proper nouns.", "places", "medium"),
    pk(P, "Every Monday, the bus picks us up early.", ["Monday", "bus", "picks", "early"], 0, "Monday is the name of a particular day.", "time", "easy"),
    pk(C, "Ramadan began on a cool evening in March.", ["Ramadan", "evening", "March", "cool"], 1, "Evening is a general word. Ramadan and March are proper nouns.", "time", "medium"),
    pk(P, "The girls bought fresh bread from Nour Bakery.", ["girls", "bread", "Nour Bakery", "fresh"], 2, "Nour Bakery is the name of one particular shop.", "things", "medium"),
    pk(C, "We crossed the Suez Canal on a large ship.", ["Suez Canal", "ship", "large", "crossed"], 1, "Ship is a general word. Suez Canal is a proper noun.", "places", "medium"),
    pk(P, "My grandmother speaks Italian at home.", ["grandmother", "Italian", "home", "speaks"], 1, "Italian is a language, and languages are proper nouns.", "tricky", "medium"),
    pk(C, "Aunt Mona drove us to the airport.", ["Aunt Mona", "airport", "drove", "us"], 1, "Airport is a general word. Aunt Mona is a name, so it is proper.", "people", "medium"),
    pk(P, "The pyramids at Giza amaze every visitor.", ["pyramids", "Giza", "visitor", "amaze"], 1, "Giza is the name of a particular place.", "places", "easy"),
    pk(C, "Captain Ali steered the boat toward the shore.", ["Captain Ali", "boat", "steered", "toward"], 1, "Boat is a general word. Captain Ali is a title with a name, so it is proper.", "people", "medium"),
    mc("Which group contains only proper nouns?", ["Egypt, Tuesday, Ahmed", "Egypt, city, Ahmed", "river, Tuesday, teacher", "Nile, month, Cairo"], 0, "Egypt, Tuesday and Ahmed all name particular things. City, river, teacher and month are common.", "tricky", "hard"),
    mc("Which group contains only common nouns?", ["ocean, bicycle, friendship", "ocean, Atlantic, bicycle", "Friday, bicycle, team", "doctor, Dr. Samy, clinic"], 0, "Ocean, bicycle and friendship are all general words. Atlantic, Friday and Dr. Samy are proper.", "tricky", "hard"),
    mc("Which proper noun is the name of a continent?", ["Africa", "Nile", "Cairo", "Arabic"], 0, "Africa is a continent. Nile is a river, Cairo is a city and Arabic is a language.", "places", "medium"),
    mc("Which common noun matches the proper noun Mediterranean Sea?", ["sea", "desert", "mountain", "city"], 0, "The Mediterranean Sea is one particular sea.", "places", "easy"),
    mc("Which sentence is capitalized correctly?", ["We visited the red sea last summer.", "We visited the Red Sea last summer.", "We visited the Red sea last Summer.", "We Visited the red Sea last summer."], 1, "Red Sea is a proper noun, so both words are capitalized. Summer is a season, so it is common.", "tricky", "hard"),
    mc("In which sentence is mom used as a proper noun?", ["My mom is a pilot.", "Can you help me, Mom?", "Every mom loves her children.", "Her mom made soup."], 1, "In Can you help me, Mom? the word is used as a name, so it is proper.", "tricky", "hard"),
    cp("We drove **north** for three hours.", "c", "Compass directions are common nouns.", "tricky", "hard"),
    cp("**Teachers** at our school wear blue badges.", "c", "Teachers is capitalized only because it begins the sentence. It is still a common noun.", "tricky", "hard"),
    pk(P, "The Great Wall of China stretches across mountains and deserts.", ["Great Wall of China", "mountains", "deserts", "stretches"], 0, "Great Wall of China is the name of one particular wall. All the words together are one proper noun.", "places", "medium"),
    mc("Which sentence contains a proper noun?", ["The scientist studied the stars.", "My friend found a shell on the shore.", "The class visited the Egyptian Museum.", "A bird built a nest in the tree."], 2, "Egyptian Museum names one particular museum. The other sentences contain only common nouns.", "things", "hard")
  ]
}];
})();
