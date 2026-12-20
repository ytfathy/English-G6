// W6 visual study guides. The examples are independent of the scored question bank.
function visualGuide(lesson, icons, escapeText) {
  const grid = (...blocks) => `<div class="vg-grid">${blocks.join("")}</div>`;
  const block = (title, ...lines) => `<div class="vg-block"><h3>${title}</h3>${lines.map(line => `<p>${line}</p>`).join("")}</div>`;
  const flow = (...steps) => `<div class="vg-flow">${steps.map(([word, label]) =>
    `<div><strong>${word}</strong><small>${label}</small></div>`).join('<span aria-hidden="true">→</span>')}</div>`;
  const pairs = (...items) => `<div class="vg-pairs">${items.map(item => `<b>${item}</b>`).join("")}</div>`;
  const guide = (icon, title, body, question, answer) => `
    <section class="vg ${lesson.id}" aria-labelledby="vg-title">
      <div class="vg-head"><svg aria-hidden="true" viewBox="0 0 56 56">${icons[icon]}</svg>
        <div><small>Week 6 · Visual guide</small><h2 id="vg-title">${title}</h2></div>
      </div>
      <div class="vg-body">${body}</div>
      <details class="vg-foot"><summary>Quick check · ${question}</summary><p>${answer}</p></details>
    </section>`;

  switch (lesson.id) {
    case "rp1":
      return guide("eye", "Who is telling the story?",
        grid(
          block("First person · I was there",
            "“<mark>I</mark> climbed the pyramid. The guide showed <mark>me</mark> the way.”",
            "The writer takes part in the event. Look for <strong>I, me, my, we, us, our</strong>."),
          block("Third person · An outside view",
            "“<mark>Maya</mark> climbed the pyramid. The guide showed <mark>her</mark> the way.”",
            "The writer describes someone else. Look for <strong>names, he, she, they</strong>.")
        ) +
        block("Look beyond the pronouns",
          "Read the narrator’s words outside dialogue. In nonfiction, look at the evidence and text features to work out the author’s purpose.") +
        grid(block("Inform", "Facts, diagrams and captions can explain how a pyramid was built."),
          block("Persuade", "An opinion backed by reasons can invite you to protect a historic site."),
          block("Entertain", "A funny travel story can make you laugh.")),
        "“I found it!” said Maya as she lifted the lid. Who narrates?",
        "A third-person narrator. Maya says “I” in dialogue. The narrator calls her Maya and uses “she.”");

    case "rf1":
      return guide("spark", "What picture do the words create?",
        grid(
          block("Simile", "“The sea was <mark>like a mirror</mark>.”", "The comparison uses <strong>like</strong> or <strong>as</strong>. Imagine still, reflective water."),
          block("Metaphor", "“The sea <mark>was a mirror</mark>.”", "One thing is described as another. The same comparison feels more direct."),
          block("Personification", "“The waves <mark>applauded</mark>.”", "Waves get a human action. Imagine the sound of clapping."),
          block("Imagery", "“<mark>Cold, salty</mark> spray stung my lips.”", "Sensory details help you feel and taste the spray."),
          block("Idiom", "“We’re <mark>in the same boat</mark>.”", "The whole phrase means we face the same situation, even on dry land."),
          block("Onomatopoeia", "“<mark>Splash!</mark> The anchor dropped.”", "The word imitates the sound of water.")
        ) +
        block("Connotation · What feeling does a word carry?",
          "Both words mean walking. A <mark>stroll</mark> sounds relaxed. A <mark>trudge</mark> suggests tired, heavy steps."),
        "“The wind whispered a secret.” Which device gives the wind a human quality?",
        "Personification. Telling a secret is a human action. It also makes the wind seem quiet and mysterious.");

    case "wanderer": {
      const words = new Map(lesson.vocab.map(v => [v.w, v.simple]));
      const group = (name, ...keys) => block(name, ...keys.map(key =>
        `<strong>${key}</strong> · ${escapeText(words.get(key))}`));
      return guide("field", "The Wanderer · 13 words at sea",
        flow(["craft", "the boat"], ["passage", "the journey"], ["destination", "the goal"]) +
        block("Picture the voyage", "The <mark>craft</mark> carries Sophie’s crew on a <mark>passage</mark> across the Atlantic. England is their <mark>destination</mark>.") +
        grid(
          group("People and behavior", "impulsive", "motley", "frets"),
          group("Places and appearance", "metropolitan", "scraggly"),
          group("Amount and size", "slew", "extensive"),
          group("Practice and movement", "trial", "coordination", "warping")
        ),
        "Why does the crew make a trial run before crossing the ocean?",
        "A trial run is a practice trip. It lets the crew test the boat and their skills before the long passage.");
    }

    case "sp3":
      return guide("sketch", "Which spelling fits the meaning?",
        grid(
          block("There · their · they’re", "<mark>They’re</mark> putting <mark>their</mark> bags over <mark>there</mark>.",
            "They’re = they are. Their shows ownership. There points to a place."),
          block("To · two · too", "I took <mark>two</mark> bags <mark>to</mark> school. They were <mark>too</mark> heavy.",
            "Two = 2. To shows direction or starts a verb phrase. Too means “also” or “more than enough.”"),
          block("Its · it’s", "<mark>It’s</mark> time for the boat to raise <mark>its</mark> sail.",
            "Try “it is.” If it fits, use it’s. Use its for ownership."),
          block("Affect · effect", "Waves <mark>affect</mark> our speed. The <mark>effect</mark> is a delay.",
            "Affect usually means to change something. An effect is a result."),
          block("Desert · dessert", "Cross a dry <mark>desert</mark>. Eat a sweet <mark>dessert</mark>.",
            "Think of two s’s for a second serving of sweets."),
          block("Precede · proceed", "Safety checks <mark>precede</mark> a trip. Then we <mark>proceed</mark>.",
            "Precede means go before. Proceed means continue."),
          block("Emigrate · immigrate", "You <mark>emigrate from</mark> one country and <mark>immigrate to</mark> another to live there.",
            "Think exit for emigrate and in for immigrate."),
          block("Moral · morale", "The story’s <mark>moral</mark> lifted our <mark>morale</mark>.",
            "A moral is a lesson. Morale is a group’s confidence."),
          block("Conscience · conscious", "I was <mark>conscious</mark> of a mistake. My <mark>conscience</mark> told me to admit it.",
            "Conscious means awake or aware. Your conscience helps you tell right from wrong.")
        ),
        "The sailors say ___ ready to leave. Which spelling fits?",
        "They’re. Replace the blank with “they are” and read the sentence again.");

    case "p23":
      return guide("whistle", "Who acts? Who receives the action?",
        flow(["She", "subject"], ["helps", "action"], ["him", "object"]) +
        grid(
          block("Subject pronouns", "Use these for the person or thing doing the action.",
            "<strong>I · you · he · she · it · we · they</strong>", "“<mark>We</mark> packed the boat.”"),
          block("Object pronouns", "Use these after an action verb or a preposition such as to, for or with.",
            "<strong>me · you · him · her · it · us · them</strong>", "“The captain thanked <mark>us</mark>.”")
        ) +
        block("Two people? Cover the other name.",
          "“Maya and <mark>I</mark> sailed.” → “<mark>I</mark> sailed.”",
          "“Dad waved to Maya and <mark>me</mark>.” → “Dad waved to <mark>me</mark>.”") +
        block("Formal linking-verb rule", "“It was <mark>she</mark> who spotted land.” After <strong>was</strong> or <strong>were</strong>, use a subject form when it renames the subject in formal writing."),
        "The coach chose Ali and ___ for the team. I or me?",
        "Me. Cover “Ali and” to hear “The coach chose me.” The pronoun receives the action.");

    case "p24":
      return guide("house", "Who owns it? Follow the noun.",
        flow(["Maya", "antecedent"], ["her bag", "before a noun"], ["hers", "stands alone"]) +
        grid(
          block("Possessive adjective", "The possessive word describes a noun.", "“This is <mark>her</mark> bag.” The noun <strong>bag</strong> follows."),
          block("Possessive pronoun", "The possessive word replaces the noun phrase.", "“This bag is <mark>hers</mark>.” The word <strong>hers</strong> replaces <strong>her bag</strong>.")
        ) +
        pairs("my → mine", "your → yours", "his → his", "her → hers", "our → ours", "their → theirs") +
        block("Trace the possessive back to its antecedent",
          "The antecedent is the word or phrase a pronoun refers to. Match the owner in person, number and gender where relevant.",
          "“<mark>The boat</mark> raised <mark>its</mark> sails.” One boat owns several sails.",
          "“<mark>The sailors</mark> raised <mark>their</mark> flag.” Several sailors share one flag.",
          "Use <strong>its</strong> for ownership. <strong>It’s</strong> means “it is” or “it has.”"),
        "The twins brought one map. The map is ___. Their or theirs?",
        "Theirs stands alone. The antecedent is “the twins.” Before the noun, you would say “their map.”");
    default:
      return "";
  }
}
