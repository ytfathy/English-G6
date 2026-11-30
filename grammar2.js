// Grammar lessons built from the teacher's Grade 6 Grammar Minilessons PDFs.
// Explanations are shown as infographic slides; questions come from each worksheet.
// Annotated examples: [[words|label]].
(function () {
const pk = (q, s, o, a, ex, tag, lv) => ({ t: "pick", q, s, o, a, ex, tag, lv });
const CHOOSE = "Choose the correct word to complete the sentence.";

/* ---------- 2.2 Singular, plural and possessive nouns ---------- */
const PL = "Choose the plural of the word in parentheses.";
const PO = "Choose the correct possessive form of the word in parentheses.";
const FX = "How should the bold noun be corrected?";
const CH = "Complete the noun chart.";
const nouns = {
  id: "n22", code: "2.2", grade: "Grade 6", unit: "Nouns and pronouns",
  title: "Singular, plural and possessive nouns",
  tags: { plural: "Regular and irregular plurals", poss: "Possessive nouns", errors: "Common errors with nouns", review: "Review of noun forms" },
  learn: {
    intro: "Nouns change form to show one or more than one, and to show who owns something.",
    slides: [
      { t: "Singular and plural nouns", rules: ["A singular noun names one person, place, thing, or idea. A plural noun names more than one person, place, thing, or idea."],
        table: { title: "Regular plural nouns", head: ["Example", "Rule"], rows: [["cats", "Add -s to the end."], ["porches", "If a singular noun ends with s, ss, x, ch, or sh, add -es."], ["parties", "If a singular noun ends with a consonant + y, change the y to an i and add -es."], ["toys", "If a singular noun ends with a vowel + y, add -s."]] } },
      { t: "Irregular plural nouns", rules: ["An irregular plural noun is a noun that does not follow the usual rules for pluralization of a noun."],
        table: { head: ["Singular", "Plural"], rows: [["half", "halves"], ["woman", "women"], ["sheep", "sheep"]] } },
      { t: "Possessive nouns", rules: ["A possessive noun names who or what owns or has something."],
        table: { head: ["Kind", "Example"], rows: [["possessive of a singular noun", "That is Dad’s painting."], ["possessive of a plural noun that does not end in s", "That is the men’s dressing room."], ["possessive of a plural noun that ends in s", "That is the girls’ dressing room."]] } },
      { t: "Common errors with nouns", rules: ["The most common error when using plural and possessive nouns is the incorrect use of the apostrophe. Possessive nouns and plural possessive nouns use apostrophes. Plural nouns do not."],
        ex: ["My [[family’s|possessive noun]] favorite thing to do after dinner is to sing [[songs|plural noun]].", "Our [[families’|plural possessive noun]] songs are pretty."] },
      { t: "Review: singular, plural and possessive nouns", rules: ["A singular noun names one person, place, thing, or idea. A plural noun names more than one. To form most plural nouns, add -s or -es to the end of the noun.", "A possessive noun names who or what owns or has something. To form a singular possessive noun, add an apostrophe (’) and -s. Also add an apostrophe and -s to form the possessive when a person’s name ends in -s.", "When a plural noun ends with -s, add only an apostrophe to form the possessive. When a plural noun, such as men, does not end with -s, add -’s."],
        ex: ["The [[students’|plural possessive]] favorite [[story|singular]] is about [[children|plural]] who visit the [[city’s|singular possessive]] water park."] },
      { t: "Connect to writing", rules: ["Singular and plural nouns form possessives in different ways. When you write possessive nouns, make sure you use the correct noun form and put the apostrophe in the correct place."],
        compare: [["Incorrect", "Sam taught his dog Max to play Sams harmonica’s. Sam and Max won awards at two different city’s animal trick contests."], ["Correct", "Sam taught his dog Max to play Sam’s harmonicas. Sam and Max won awards at two different cities’ animal trick contests."]] }
    ]
  },
  qs: [
    pk(PL, "The ___ (child) danced well, and so did the (man).", ["children", "childs", "childrens", "childes"], 0, "Child has an irregular plural: children.", "plural", "easy"),
    pk(PL, "The children danced well, and so did the ___ (man).", ["men", "mans", "mens", "manes"], 0, "Man has an irregular plural: men.", "plural", "easy"),
    pk(PL, "She carved the ___ (bench) with (knife).", ["benches", "benchs", "benchies", "bench’s"], 0, "Bench ends in ch, so add -es.", "plural", "easy"),
    pk(PL, "She carved the benches with ___ (knife).", ["knives", "knifes", "knifs", "knive"], 0, "Knife is irregular: the f changes to v and -es is added.", "plural", "medium"),
    pk(PL, "The photo featured ___ (fox) and (mouse).", ["foxes", "foxs", "foxen", "foxies"], 0, "Fox ends in x, so add -es.", "plural", "easy"),
    pk(PL, "The photo featured foxes and ___ (mouse).", ["mice", "mouses", "mices", "mouse"], 0, "Mouse has an irregular plural: mice.", "plural", "medium"),
    pk(PL, "There are ___ (wolf) and (deer) in the park.", ["wolves", "wolfs", "wolfes", "wolve"], 0, "Wolf is irregular: the f changes to v and -es is added.", "plural", "medium"),
    pk(PL, "There are wolves and ___ (deer) in the park.", ["deer", "deers", "deeres", "dears"], 0, "Deer stays the same in the plural, like sheep.", "plural", "hard"),
    pk(PL, "The salad contained ___ (tomato) and (cucumber).", ["tomatoes", "tomatos", "tomatoe", "tomatoies"], 0, "Tomato takes -es in the plural: tomatoes.", "plural", "medium"),
    pk(PL, "The salad contained tomatoes and ___ (cucumber).", ["cucumbers", "cucumberes", "cucumberies", "cucumber’s"], 0, "Most nouns just add -s.", "plural", "easy"),
    pk(PL, "The three ___ (woman) went to a play together.", ["women", "womans", "womens", "womanes"], 0, "Woman has an irregular plural: women.", "plural", "easy"),
    pk(PL, "There were more ___ (bike) than (car) on the road.", ["bikes", "bikies", "bike’s", "bikees"], 0, "Add -s to make the plural. An apostrophe would show ownership, not more than one.", "plural", "easy"),
    pk(PL, "There were more bikes than ___ (car) on the road.", ["cars", "cares", "car’s", "caries"], 0, "Add -s to make the plural.", "plural", "easy"),
    pk(PL, "The ___ (mountain) look beautiful under the sky filled with (star).", ["mountains", "mountaines", "mountain’s", "mountainies"], 0, "Add -s to make the plural.", "plural", "easy"),
    pk(PL, "The mountains look beautiful under the sky filled with ___ (star).", ["stars", "stares", "star’s", "staries"], 0, "Add -s to make the plural.", "plural", "easy"),
    pk(PO, "The ___ keys were silver. (pianos)", ["pianos’", "piano’s", "pianos’s", "pianos"], 0, "Pianos is a plural ending in s, so add only an apostrophe.", "poss", "medium"),
    pk(PO, "The ___ dance was simple. (children)", ["children’s", "childrens’", "children’", "childrens"], 0, "Children is a plural that does not end in s, so add -’s.", "poss", "medium"),
    pk(PO, "The ___ frames were damaged. (canvasses)", ["canvasses’", "canvasses’s", "canvasse’s", "canvasses"], 0, "Canvasses is a plural ending in s, so add only an apostrophe.", "poss", "hard"),
    pk(PO, "The ___ case was very heavy. (tuba)", ["tuba’s", "tubas’", "tubas", "tuba’"], 0, "Tuba is singular, so add an apostrophe and -s.", "poss", "easy"),
    pk(PO, "The cartoon ___ feet were drawn wrong. (geese)", ["geese’s", "geeses’", "geese’", "geeses"], 0, "Geese is a plural that does not end in s, so add -’s.", "poss", "hard"),
    pk(PO, "The ___ pen was leaking ink. (teacher)", ["teacher’s", "teachers’", "teachers", "teacher’"], 0, "Teacher is singular, so add an apostrophe and -s.", "poss", "easy"),
    pk(PO, "The ___ fingers were fast and confident. (musician)", ["musician’s", "musicians’", "musicians", "musician’"], 0, "Musician is singular, so add an apostrophe and -s.", "poss", "easy"),
    pk(PO, "The ___ costume dresses were brightly colored. (women)", ["women’s", "womens’", "women’", "womens"], 0, "Women is a plural that does not end in s, so add -’s.", "poss", "medium"),
    pk(FX, "The **stories** plot revolved around an old painting.", ["story’s", "storys", "storie’s", "stories’s"], 0, "The plot belongs to one story, so use the singular possessive: story’s.", "errors", "hard"),
    pk(FX, "The **singer’s** rehearsed their duet.", ["singers", "singers’", "singers’s", "singer’"], 0, "Nothing is owned here and a duet needs two people, so use the plain plural with no apostrophe: singers.", "errors", "medium"),
    pk(FX, "George approached one of the **stages** many entrances.", ["stage’s", "stages’s", "stage", "stagess"], 0, "The entrances belong to the stage, so use the possessive: stage’s.", "errors", "medium"),
    pk(FX, "The ballet was filled with beautiful **dancer’s** costumes.", ["dancers’", "dancers", "dancer", "dancers’s"], 0, "The costumes belong to many dancers, a plural ending in s, so add only an apostrophe: dancers’.", "errors", "hard"),
    pk(FX, "Suddenly, the **auditoriums** lights went out.", ["auditorium’s", "auditoriums’s", "auditorium", "auditoriumes"], 0, "The lights belong to the auditorium, so use the possessive: auditorium’s.", "errors", "medium"),
    pk(FX, "Her music **pages’** fluttered in the wind.", ["pages", "page’s", "pages’s", "page"], 0, "Nothing belongs to the pages here, so use the plain plural: pages.", "errors", "medium"),
    pk(FX, "Sara immediately thought about last **nights’** performance.", ["night’s", "nights", "night", "nights’s"], 0, "The performance belongs to one night, so use the singular possessive: night’s.", "errors", "hard"),
    pk(FX, "All of the **girl’s** costumes were blue and green.", ["girls’", "girls", "girl", "girls’s"], 0, "All of the costumes belong to many girls, so use the plural possessive: girls’.", "errors", "hard"),
    pk(CH, "Singular: contest → Plural: ___", ["contests", "contestes", "contest’s", "contests’"], 0, "Add -s to make the plural.", "review", "easy"),
    pk(CH, "Singular: contest → Plural possessive: ___", ["contests’", "contest’s", "contests’s", "contests"], 0, "Contests ends in s, so add only an apostrophe.", "review", "medium"),
    pk(CH, "Singular: child → Plural: ___", ["children", "childs", "children’s", "childrens"], 0, "Child has an irregular plural: children.", "review", "easy"),
    pk(CH, "Singular: child → Plural possessive: ___", ["children’s", "childrens’", "children’", "childs’"], 0, "Children does not end in s, so add -’s.", "review", "medium"),
    pk(CH, "Singular: class → Singular possessive: ___", ["class’s", "classes’", "class’", "classs"], 0, "For a singular noun, add an apostrophe and -s, even when it ends in s.", "review", "hard"),
    pk(CH, "Singular: class → Plural possessive: ___", ["classes’", "classes’s", "class’s", "classes"], 0, "Classes ends in s, so add only an apostrophe.", "review", "medium"),
    pk(CH, "Singular: library → Plural: ___", ["libraries", "librarys", "library’s", "libraryes"], 0, "Library ends in a consonant + y, so change the y to i and add -es.", "review", "medium"),
    pk(CH, "Singular: library → Singular possessive: ___", ["library’s", "libraries’", "librarys’", "library"], 0, "Library is singular, so add an apostrophe and -s.", "review", "medium")
  ]
};

/* ---------- 2.3 Subject and object pronouns ---------- */
const SP = "Which word is the subject pronoun?";
const OP = "Which word is the object pronoun?";
const FORM = "Which form does the correct pronoun take?";
const subj = {
  id: "p23", code: "2.3", grade: "Grade 6", unit: "Nouns and pronouns",
  title: "Subject and object pronouns",
  tags: { so: "Subject and object pronouns", compound: "Pronouns in compounds", linking: "Pronouns after linking verbs", review: "Review kinds of pronouns" },
  learn: {
    intro: "Pronouns replace nouns. Use a subject pronoun where a subject belongs and an object pronoun where an object belongs.",
    slides: [
      { t: "Subject and object pronouns", rules: ["A subject pronoun takes the place of a noun used as a subject.", "An object pronoun takes the place of a noun used as the object of an action verb. Object pronouns can also follow words such as at, for, in, to, and with."],
        ex: ["When my neighbor arrived, [[she|subject pronoun]] called out to [[me|object pronoun]]."] },
      { t: "Pronouns in compounds", rules: ["Use subject pronouns (I, you, he, she, it, we, they) in compound subjects.", "Use object pronouns (me, you, him, her, it, us, them) in compound objects.", "Antecedents should be clear to avoid vague pronouns. (I, me, and you don’t need antecedents.)"],
        ex: ["The crossing guard said to be careful, and [[Hank and I|compound subject]] listened to him.", "The crossing guard said to be careful, and I listened to [[him and my mom|compound object]].", "The [[crossing guard|antecedent]] said to be careful, and I listened to [[him|pronoun]]."] },
      { t: "Pronouns after linking verbs", rules: ["Use a subject pronoun after a linking verb.", "A singular noun is replaced by a singular pronoun (I, you, he, she, it). A plural noun is replaced by a plural pronoun (we, you, they)."],
        ex: ["It [[was|linking verb]] [[I|subject pronoun]] who knew what to do.", "[[Annie|antecedent]] was [[she|pronoun]] who knew what to do."] },
      { t: "Review kinds of pronouns", rules: ["A pronoun is a word that can replace a noun; the noun it replaces is the antecedent.", "A subject pronoun replaces a noun as the subject of a sentence. It is also used after a linking verb.", "An object pronoun replaces a noun after an action verb or a word such as to, in, for, by, or at."],
        ex: ["Luis let the dogs out. [[They|subject pronoun]] did not move. Luis led [[them|object pronoun]] out."] },
      { t: "Review: compounds", rules: ["Use a subject pronoun when writing compound subjects.", "Use an object pronoun when writing compound objects."],
        ex: ["Andrew said, “[[Diego and I|compound subject]] will demonstrate the experiment. Everyone can watch [[him and me|compound direct object]].”"] },
      { t: "Connect to writing", rules: ["You can make your writing more interesting by replacing repetitive nouns with pronouns. When two sentences have the same subject, replace the second occurrence with a pronoun.", "Correct any vague pronouns by clearly stating whom or what the pronoun is referring about."],
        compare: [["Sentences with repeated subject", "Wildlife managers care for natural habitats. Wildlife managers want to save elk."], ["Sentences with pronoun", "Wildlife managers care for natural habitats. They want to save elk."]] }
    ]
  },
  qs: [
    pk(SP, "When my friend received the new book, she was excited.", ["she", "my", "friend", "book"], 0, "She replaces my friend as the subject of was excited.", "so", "easy"),
    pk(SP, "They said that temperatures would drop this week.", ["They", "temperatures", "week", "said"], 0, "They is the subject of said.", "so", "easy"),
    pk(SP, "I helped my brother with his homework.", ["I", "my", "his", "brother"], 0, "I is the subject of helped. My and his are possessive words.", "so", "easy"),
    pk(OP, "Marco took off the boots and put them by the door.", ["them", "Marco", "boots", "door"], 0, "Them replaces the boots as the object of put.", "so", "easy"),
    pk(OP, "The coach talked to me about the next big game.", ["me", "coach", "game", "talked"], 0, "Me follows the word to, so it is an object pronoun.", "so", "easy"),
    pk(OP, "Julia and Malik saved seats for us.", ["us", "Julia", "seats", "Malik"], 0, "Us follows the word for, so it is an object pronoun.", "so", "easy"),
    pk(CHOOSE, "After the meal, the neighbors gave ___ and others food to take home.", ["we", "us"], 1, "The pronoun is part of a compound object of gave, so use the object pronoun us.", "compound", "medium"),
    pk(CHOOSE, "Dad can be funny. Mom and ___ sometimes tell interesting stories.", ["him", "he"], 1, "Mom and he is a compound subject, so use the subject pronoun he.", "compound", "medium"),
    pk(CHOOSE, "My sister asked what ___ and I should do to help.", ["she", "her"], 0, "She and I is a compound subject of should do, so use she.", "compound", "medium"),
    pk(CHOOSE, "You and ___ should talk later.", ["I", "me"], 0, "You and I is a compound subject, so use I.", "compound", "easy"),
    pk(CHOOSE, "When I cook with my brothers, Mom watches me and ___.", ["they", "them"], 1, "Me and them is a compound object of watches, so use them.", "compound", "medium"),
    pk(CHOOSE, "Check your mailboxes. ___ should contain an important letter.", ["They", "Them"], 0, "The pronoun is the subject of should contain, so use They.", "compound", "easy"),
    pk(CHOOSE, "Everyone thinks an emergency won’t happen to him or ___.", ["she", "her"], 1, "Him or her follows the word to, so use the object pronoun her.", "compound", "medium"),
    pk(CHOOSE, "The paintings are beautiful, and ___ will hang them on the walls.", ["we", "us"], 0, "The pronoun is the subject of will hang, so use we.", "compound", "easy"),
    pk(CHOOSE, "Maria was ___ who took the art class.", ["she", "her", "they", "them"], 0, "After the linking verb was, use a singular subject pronoun for Maria: she.", "linking", "medium"),
    pk(CHOOSE, "Tariq and I were ___ who didn’t understand the plan.", ["he", "him", "we", "us"], 2, "After the linking verb were, use the plural subject pronoun we for Tariq and I.", "linking", "hard"),
    pk(CHOOSE, "Am ___ the one who should plan our trip?", ["me", "I", "them", "they"], 1, "Am is a linking verb, so use the subject pronoun I.", "linking", "medium"),
    pk(CHOOSE, "The organizer was ___, not he.", ["she", "her"], 0, "After the linking verb was, use the subject pronoun she.", "linking", "medium"),
    pk(CHOOSE, "The organizer was she, not ___.", ["he", "him", "us", "we"], 0, "The pronoun still follows was, so use the singular subject pronoun he.", "linking", "hard"),
    pk(CHOOSE, "Are these students ___ who should go first?", ["them", "they", "me", "I"], 1, "After the linking verb are, use the plural subject pronoun they for students.", "linking", "medium"),
    pk(CHOOSE, "I knew it was ___ who should do that.", ["I", "me"], 0, "After the linking verb was, use the subject pronoun I.", "linking", "hard"),
    pk(CHOOSE, "My teammates are ___ who are sitting on the bleachers.", ["them", "they"], 1, "After the linking verb are, use the subject pronoun they.", "linking", "medium"),
    pk(CHOOSE, "Are ___ the ones who are so lucky?", ["he", "him", "we", "us"], 2, "Are is a linking verb and ones is plural, so use the plural subject pronoun we.", "linking", "hard"),
    pk(CHOOSE, "Patricia and ___ arrived at the workshop early.", ["she", "her"], 0, "The pronoun is part of the subject, so use she.", "review", "easy"),
    pk(CHOOSE, "___ were excited.", ["She and I", "Her and me", "She and me", "Her and I"], 0, "Both pronouns are in a compound subject, so both must be subject pronouns: She and I.", "review", "medium"),
    pk(CHOOSE, "It was ___ who taught me how to make a birdhouse.", ["she", "her"], 0, "The pronoun follows the linking verb was, so use she.", "review", "medium"),
    pk(CHOOSE, "I wanted to call ___ to say thank you.", ["she", "her"], 1, "The pronoun is the direct object of call, so use her.", "review", "easy"),
    pk(CHOOSE, "The neighbors helped ___ gather the materials.", ["we", "us"], 1, "The pronoun is the direct object of helped, so use us.", "review", "easy"),
    pk(CHOOSE, "It was ___ who were so kind.", ["they", "them"], 0, "The pronoun follows the linking verb was, so use they.", "review", "medium"),
    pk(FORM, "Patricia and **she** arrived at the workshop early.", ["subject", "subject after linking verb", "direct object", "object after a preposition"], 0, "She is a subject pronoun used as the subject of arrived.", "review", "hard"),
    pk(FORM, "**She** and **I** were excited.", ["compound subject", "subject after linking verb", "direct object", "compound object"], 0, "She and I together form the compound subject of were.", "review", "hard"),
    pk(FORM, "It was **she** who taught me how to make a birdhouse.", ["subject after linking verb", "compound subject", "direct object", "object after a preposition"], 0, "She follows the linking verb was.", "review", "hard"),
    pk(FORM, "I wanted to call **her** to say thank you.", ["direct object", "subject", "subject after linking verb", "compound subject"], 0, "Her receives the action of call, so it is a direct object.", "review", "hard"),
    pk(FORM, "The neighbors helped **us** gather the materials.", ["direct object", "subject", "subject after linking verb", "compound subject"], 0, "Us receives the action of helped, so it is a direct object.", "review", "hard"),
    pk(FORM, "It was **they** who were so kind.", ["subject after linking verb", "direct object", "compound subject", "object after a preposition"], 0, "They follows the linking verb was.", "review", "hard")
  ]
};

/* ---------- 2.4 Possessive pronouns and adjectives ---------- */
const PA = "Which word is a possessive adjective?";
const PP = "Which word is a possessive pronoun?";
const AN = "What is the antecedent of the bold word?";
const KIND = "Is the bold word a personal pronoun or a possessive pronoun or adjective?";
const K2 = ["personal pronoun", "possessive pronoun or adjective"];
const poss = {
  id: "p24", code: "2.4", grade: "Grade 6", unit: "Nouns and pronouns",
  title: "Possessive pronouns and adjectives",
  tags: { poss: "Possessive pronouns and adjectives", agree: "Pronoun–antecedent agreement", errors: "Common errors with possessives", review: "Review using correct pronouns" },
  learn: {
    intro: "Possessive words show ownership, and every pronoun must match the word it refers to.",
    slides: [
      { t: "Possessive pronouns and adjectives", rules: ["A possessive pronoun shows ownership and replaces a possessive noun.", "A possessive adjective shows ownership and modifies or describes a noun."],
        ex: ["This bag contains [[her|possessive adjective]] lunch.", "That bag contains [[his|possessive pronoun]]."] },
      { t: "Pronoun–antecedent agreement", rules: ["An antecedent is the word, phrase, or clause to which a pronoun or possessive refers.", "A possessive pronoun must be in agreement with its antecedent."],
        ex: ["My [[mother|antecedent]] said the idea was [[hers|possessive pronoun]].", "My [[father|antecedent]] said the idea was [[his|possessive pronoun]]."] },
      { t: "Common errors with pronouns and possessives", rules: ["One common error is using a possessive word that doesn’t agree with its antecedent in number, gender, or person.", "Another common error is confusing some possessive words with words that sound the same but are spelled differently."],
        compare: [["Incorrect", "Michael’s cat often sleeps in their room.\nAre they wearing they’re baseball caps?"], ["Correct", "Michael’s cat often sleeps in his room.\nAre they wearing their baseball caps?"]] },
      { t: "Review using correct pronouns", rules: ["A pronoun takes the place of a noun. Personal pronouns take the place of people or things.", "A possessive pronoun shows ownership. It is used to replace a possessive noun. Some possessive words are used as adjectives."],
        table: { head: ["", "Personal: singular", "Personal: plural", "Possessive: singular", "Possessive: plural"], rows: [["First person", "I, me", "we, us", "my, mine", "our, ours"], ["Second person", "you", "you", "your, yours", "your, yours"], ["Third person", "he, him, she, her, it", "they, them", "his, her, hers, its", "their, theirs"]] } },
      { t: "Review: antecedents", rules: ["The antecedent of a pronoun is the noun or nouns to which the pronoun refers."],
        ex: ["[[Paul|antecedent]] swept the floor with [[his|possessive adjective]] broom. Then [[he|pronoun]] grabbed the mop."], note: "Paul is the antecedent. His and he refer to Paul." },
      { t: "Connect to writing", rules: ["You can make your writing clearer by making sure your antecedents and pronouns match in number and person. A shift in person or number can confuse your readers."],
        compare: [["Shifts in pronoun number and person", "A person who flies in hot air balloons has fun. We flew over a lake, but the flight scares you a bit."], ["Consistent pronoun number and person", "People who fly in hot air balloons have fun. They fly over a lake, but the flight scares them a bit.\nSuzanne and I flew over a lake. We had fun, but the flight scared us a bit."]] }
    ]
  },
  qs: [
    pk(PA, "Your face shows happiness. Mine shows confusion.", ["Your", "face", "happiness", "confusion"], 0, "Your describes the noun face, so it is a possessive adjective.", "poss", "easy"),
    pk(PP, "Your face shows happiness. Mine shows confusion.", ["Mine", "face", "shows", "happiness"], 0, "Mine stands alone and replaces my face, so it is a possessive pronoun.", "poss", "medium"),
    pk(PA, "Her favorite sport is badminton.", ["Her", "favorite", "sport", "badminton"], 0, "Her describes the noun sport.", "poss", "easy"),
    pk(PA, "Rick nodded his head enthusiastically.", ["his", "Rick", "head", "nodded"], 0, "His describes the noun head.", "poss", "easy"),
    pk(PA, "Adam and Mariam brought their lunches from home.", ["their", "lunches", "home", "Adam"], 0, "Their describes the noun lunches.", "poss", "easy"),
    pk(PA, "We played our favorite songs. Then they played theirs.", ["our", "We", "they", "songs"], 0, "Our describes the noun songs. We and they are personal pronouns.", "poss", "medium"),
    pk(PP, "We played our favorite songs. Then they played theirs.", ["theirs", "We", "they", "songs"], 0, "Theirs stands alone and replaces their songs.", "poss", "medium"),
    pk(PA, "What is your favorite movie of all time?", ["your", "favorite", "movie", "time"], 0, "Your describes the noun movie.", "poss", "easy"),
    pk(PA, "My friends can often read my feelings. I can read theirs, too.", ["my", "friends", "feelings", "I"], 0, "My describes a noun (friends, feelings). I is a personal pronoun.", "poss", "medium"),
    pk(PP, "My friends can often read my feelings. I can read theirs, too.", ["theirs", "I", "feelings", "friends"], 0, "Theirs stands alone and replaces their feelings.", "poss", "medium"),
    pk(AN, "Because I was the oldest, the job was **mine**.", ["I", "oldest", "job", "Because"], 0, "Mine refers to I.", "agree", "medium"),
    pk(AN, "Maria said **her** mother would attend the talent show.", ["Maria", "mother", "show", "talent"], 0, "Her refers to Maria.", "agree", "easy"),
    pk(AN, "Did you find **yours** yet?", ["you", "Did", "find", "yet"], 0, "Yours refers to you.", "agree", "easy"),
    pk(AN, "I still haven’t found **mine**.", ["I", "found", "still", "haven’t"], 0, "Mine refers to I.", "agree", "easy"),
    pk(AN, "Some people bite **their** nails.", ["people", "Some", "nails", "bite"], 0, "Their refers to people, a plural noun.", "agree", "easy"),
    pk(AN, "Tariq says **his** is a friendly smile.", ["Tariq", "smile", "friendly", "says"], 0, "His refers to Tariq.", "agree", "easy"),
    pk(AN, "I am wondering if this book is **mine**.", ["I", "book", "this", "wondering"], 0, "Mine refers to I.", "agree", "medium"),
    pk(AN, "Anita said the red sweater is **hers**.", ["Anita", "sweater", "red", "said"], 0, "Hers refers to Anita.", "agree", "easy"),
    pk(AN, "I always feel better after talking to **my** friends.", ["I", "friends", "better", "talking"], 0, "My refers to I.", "agree", "medium"),
    pk(AN, "You are happy. **Yours** is a genuine laugh.", ["You", "happy", "laugh", "genuine"], 0, "Yours refers to you.", "agree", "medium"),
    pk(CHOOSE, "I gave ___ favorite book to Gabriela.", ["my", "mine"], 0, "The word describes the noun book, so use the possessive adjective my.", "errors", "easy"),
    pk(CHOOSE, "Quinn and Jamal rode ___ bikes.", ["his", "their"], 1, "The antecedent Quinn and Jamal is plural, so use their.", "errors", "medium"),
    pk(CHOOSE, "Henri and Lucy asked me to water ___ plants.", ["they’re", "their", "there"], 1, "Their shows ownership. They’re means they are, and there names a place.", "errors", "medium"),
    pk(CHOOSE, "We could have continued on ___ way.", ["its", "our"], 1, "The antecedent we is first person plural, so use our.", "errors", "medium"),
    pk(CHOOSE, "You were very brave to give ___ presentation to the class.", ["you’re", "your"], 1, "Your shows ownership. You’re means you are.", "errors", "medium"),
    pk(CHOOSE, "Tell Marie to pick up ___ homework after class.", ["his", "her"], 1, "The antecedent Marie is female, so use her.", "errors", "easy"),
    pk(CHOOSE, "Daniel shouldn’t worry. ___ should just do his best.", ["You", "He"], 1, "The sentence is about Daniel, so use the third-person pronoun He.", "errors", "hard"),
    pk(CHOOSE, "Daniel shouldn’t worry. He should just do ___ best.", ["your", "his"], 1, "The antecedent is Daniel, so use his.", "errors", "hard"),
    pk(CHOOSE, "My friend explained the idea clearly, and I appreciated ___ help.", ["they’re", "their", "there"], 1, "Their shows ownership of the help. They’re means they are, and there names a place.", "errors", "hard"),
    pk(AN, "Because the captain is a good leader, everyone respects **him**.", ["captain", "everyone", "Because", "respects"], 0, "Him refers to the captain.", "review", "medium"),
    pk(KIND, "Because the captain is a good leader, everyone respects **him**.", K2, 0, "Him takes the place of a person, so it is a personal pronoun.", "review", "medium"),
    pk(AN, "The carpenters do **their** jobs well.", ["carpenters", "jobs", "well", "do"], 0, "Their refers to the carpenters.", "review", "easy"),
    pk(KIND, "The carpenters do **their** jobs well.", K2, 1, "Their shows ownership of jobs.", "review", "medium"),
    pk(AN, "The notebook is Julia’s, but Leo is holding **it**.", ["notebook", "Julia’s", "Leo", "holding"], 0, "It refers to the notebook.", "review", "hard"),
    pk(KIND, "The notebook is Julia’s, but Leo is holding **it**.", K2, 0, "It takes the place of a thing, so it is a personal pronoun.", "review", "medium"),
    pk(AN, "Owen said, “The yellow notebook is **mine**.”", ["Owen", "notebook", "yellow", "said"], 0, "Mine refers to Owen, the speaker.", "review", "hard"),
    pk(KIND, "Owen said, “The yellow notebook is **mine**.”", K2, 1, "Mine shows ownership of the notebook.", "review", "medium"),
    pk(AN, "Angela nodded **her** head.", ["Angela", "head", "nodded"], 0, "Her refers to Angela.", "review", "easy"),
    pk(KIND, "Angela nodded **her** head.", K2, 1, "Her shows whose head it is.", "review", "easy"),
    pk(AN, "Jon hesitated. Then **he** joined Emma in the race.", ["Jon", "Emma", "race", "hesitated"], 0, "He refers to Jon.", "review", "medium"),
    pk(KIND, "Jon hesitated. Then **he** joined Emma in the race.", K2, 0, "He takes the place of a person, so it is a personal pronoun.", "review", "easy"),
    pk(AN, "Maria and Abby walked on the beach, which was full of crabs. The girls thought **they** seemed afraid.", ["crabs", "girls", "beach", "Abby"], 0, "The girls thought the crabs seemed afraid, so they refers to crabs.", "review", "hard"),
    pk(KIND, "Maria and Abby walked on the beach, which was full of crabs. The girls thought **they** seemed afraid.", K2, 0, "They takes the place of the crabs, so it is a personal pronoun.", "review", "medium")
  ]
};

window.GRAMMAR = (window.GRAMMAR || []).concat([nouns, subj, poss]);
})();
