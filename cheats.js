// Short text for the Quick Review sheets: the rule only, no examples.
// cards: [sticker file in stickers/, heading, the rule in one line, optional word tags]
// A lesson that is not listed here still gets a sheet, made from the headings and rules in its Learn tab.
window.CHEATS = {
  hh1: { big: "Every noun is common or proper.", cards: [
    ["town", "Common noun", "A general name. Small letter."],
    ["pyramid", "Proper noun", "One special name. Capital letter."],
    ["train", "Long name", "Many words can be ONE proper noun."]],
    tip: "A capital at the start of a sentence does not make a word proper!" },
  n22: { big: "How many? Who owns it?", cards: [
    ["apples", "Plural", "Add -s. After s, ss, x, ch, sh add -es. Consonant + y becomes -ies."],
    ["butterfly", "Irregular plural", "It breaks the rules. Learn it by heart."],
    ["backpack", "One owner", "Add ’s"],
    ["kite", "Many owners", "Look at the last letter of the plural.", ["ends in s: add ’ only", "no s: add ’s"]]],
    tip: "Just plural? NO apostrophe!" },
  p23: { big: "Pronouns take the place of nouns.", cards: [
    ["kick", "Subject pronoun", "It DOES the action.", ["I", "you", "he", "she", "it", "we", "they"]],
    ["catch", "Object pronoun", "It RECEIVES the action, or comes after to, for, with, at, in.", ["me", "you", "him", "her", "it", "us", "them"]],
    ["chain", "After a linking verb", "Use a subject pronoun."]],
    sticker: "cover", tip: "Two people? Cover the other name and listen!" },
  p24: { big: "Possessives show who owns it.", cards: [
    ["lunchbox", "Possessive adjective", "Comes BEFORE a noun.", ["my", "your", "his", "her", "its", "our", "their"]],
    ["treasure", "Possessive pronoun", "Stands ALONE.", ["mine", "yours", "his", "hers", "ours", "theirs"]],
    ["pointback", "Antecedent", "The word the pronoun points back to. Match number, gender and person."]],
    tip: "its = owner     it’s = it is" },
  g213: { big: "An appositive explains the noun next to it.", cards: [
    ["queen", "Noun first", "The noun comes first. It is usually a name."],
    ["sign", "Appositive next", "It tells you who or what the noun is."],
    ["commas", "Hug it with commas", "One comma before. One after, unless the sentence ends."]],
    sticker: "cover", tip: "Cover it. Sentence still works? That is the appositive!" },
  jj2: { big: "I or me? Ask: who does the action?", cards: [
    ["selfie", "I", "You DO the action (subject)."],
    ["catch", "me", "You RECEIVE the action (object)."],
    ["gift", "me after a preposition", "Always me, never I.", ["to", "for", "with", "from", "between"]],
    ["door", "Be polite", "Name the other person first."]],
    sticker: "cover", tip: "Cover the other name and listen!" },
  gg8: { big: "A clause has a subject + a verb.", cards: [
    ["hero", "Independent clause", "Complete thought. It stands alone."],
    ["puzzle", "Dependent clause", "Not complete. It needs a partner.", ["because", "when", "if", "although", "until", "unless"]],
    ["teddy", "Relative clause", "A dependent clause that describes a noun.", ["who", "whom", "whose", "which", "that"]]],
    tip: "Read it alone. Sounds unfinished? It is dependent!" },
  tt1: { big: "Capital letters mark starts and names.", cards: [
    ["calendar", "Always capital", "First word, I, names, days, months, holidays, languages."],
    ["book", "Titles of works", "First word, last word and all important words."],
    ["doctor", "Titles of people", "Capital when the title comes before a name."],
    ["letter", "Letters and quotations", "Greeting, first word of the closing, first word of a quotation."]],
    tip: "Seasons, directions and school subjects stay small!" },
  c1: { big: "Why did the author write it? Think PIE!", cards: [
    ["megaphone", "P = Persuade", "The author wants you to DO or BELIEVE something."],
    ["owl", "I = Inform", "The author wants to TEACH you facts or steps."],
    ["jester", "E = Entertain", "The author wants you to ENJOY it."]],
    tip: "Look at the whole text, not one sentence!" },
  rl1: { big: "The pieces that make a story.", cards: [
    ["characters", "Characters", "WHO is in the story."],
    ["place", "Setting", "WHERE and WHEN it happens."],
    ["mountain", "Plot", "Conflict = the problem. Resolution = how it is solved."],
    ["dominoes", "Events", "The things that happen."]],
    tip: "Know a character: what they say, think and do!" },
  rf1: { big: "Words that paint a picture.", cards: [
    ["sunlion", "Simile", "Compares with LIKE or AS."],
    ["wand", "Metaphor", "Says one thing IS another."],
    ["tree", "Personification", "A thing acts like a human."],
    ["senses", "Imagery", "Uses the five senses."],
    ["secret", "Idiom", "A saying with a hidden meaning."],
    ["bang", "Onomatopoeia", "A word that sounds like its noise."],
    ["heart", "Connotation", "The feeling a word carries."]] },
  rp1: { big: "Who is telling it, and why?", cards: [
    ["selfie", "First person", "The author is in it.", ["I", "me"]],
    ["binoculars", "Third person", "The author tells about others.", ["he", "she", "they"]],
    ["detective", "Find the purpose", "Look at the facts, opinions, pictures and charts.", ["persuade", "inform", "entertain"]]],
    tip: "Ask: what did the author include, and why?" },
  rt1: { big: "How is the text built? Spot the signal words!", cards: [
    ["scale", "Compare / Contrast", "Alike and different.", ["but", "both", "however", "and"]],
    ["push", "Cause / Effect", "What happened and why.", ["because", "so", "in order to", "as a result"]],
    ["stairs", "Sequence", "In time order or order of importance.", ["first", "next", "then", "after", "finally"]],
    ["repair", "Problem / Solution", "A problem and how it is solved.", ["problem", "solution", "propose", "suggest"]]] },
  rm1: { big: "Stuck? Stop and fix it!", cards: [
    ["stop", "Stop and ask", "Do I understand what I just read?"],
    ["dictionary", "Hard word?", "Decode it. Use context clues. Swap it. Look it up."],
    ["reread", "Confusing part?", "Reread. Take notes. Think about what you know. Look at the pictures."]],
    tip: "Understand it? Keep reading!" },
  f3: { big: "It does not mean exactly what it says.", cards: [
    ["sunlion", "Simile", "Compares with LIKE or AS."],
    ["wand", "Metaphor", "Says one thing IS another."],
    ["secret", "Idiom", "A saying with a hidden meaning."],
    ["elephant", "Hyperbole", "A HUGE exaggeration."],
    ["tree", "Personification", "A thing acts like a human."]],
    tip: "Ask: what does the writer really mean?" },
  w1: { big: "Know the root, unlock the word!", cards: [
    ["temple", "Greek roots", "Science and technology words.", ["bio = life", "geo = earth", "tele = far", "graph = write", "therm = heat", "phon = sound"]],
    ["helmet", "Latin roots", "Many everyday words.", ["port = carry", "spect = look", "aud = hear", "dict = say", "rupt = break", "vis = see"]],
    ["bricks", "Build the meaning", "Root + prefix or suffix = the meaning."]],
    tip: "Check that your meaning fits the sentence!" },
  v3: { big: "sub- usually means UNDER.", cards: [
    ["submarine", "Under", "Under or below something."],
    ["pizza", "Smaller part", "A small part of something bigger."],
    ["rank", "Lower", "Lower in rank or quality."]],
    tip: "No base word after sub? Then it is not a prefix!" },
  rc1: { big: "Read all of it. Then go back and find the answer.", cards: [
    ["umbrella", "Central idea", "What the WHOLE passage is about."],
    ["support", "Supporting details", "Facts that explain the central idea."],
    ["rock", "Challenges", "The problem comes after a signal word.", ["however", "but", "though", "not easy"]],
    ["clue", "Meaning of a phrase", "Not word by word. Use the sentences around it."]],
    tip: "Wrong answers are too small, too big, or not in the text!" }
};
// Words that have their own sticker: stickers/w-<word>.webp. Other words use their vocabulary card icon.
window.WORD_STICKERS = "innovations blueprint manufacturer advances haphazardly captivated appealing orderly bombarded stimulated crude dissect precision revolutionary household livestock predator herder solution traditional rigged-up cropland sterile artery abdomen efficacy replicate integrated amateur prosthetics liable passage craft metropolitan destination impulsive motley frets slew extensive trial scraggly coordination warping".split(" ");
