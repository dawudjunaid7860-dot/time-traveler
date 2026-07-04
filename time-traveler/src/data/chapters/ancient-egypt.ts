import { ChapterContent } from "@/types";

export const ancientEgypt: ChapterContent = {
  id: "ancient-egypt",
  index: 6,
  era: "Ancient Civilizations",
  title: "Ancient Egypt",
  tagline: "Pyramids, pharaohs, and the Nile",
  yearLabel: "3,100–30 BCE",
  colorAccent: "#F0B429",
  icon: "Pyramid",
  status: "unlocked",
  xpTotal: 185, // = 5 hotspots (75) + 6 quiz questions (70) + mini-game (40)
  coinTotal: 30, // = mini-game reward; no other action grants coins in this chapter

  introNarration:
    "The timeline flickers. A wall of sand rises where a river should be — Ancient Egypt is fading from history. Step through the portal, Time Traveler. The Nile is waiting.",

  hotspots: [
    {
      id: "pyramid",
      label: "The Great Pyramid",
      x: 22,
      y: 55,
      icon: "Pyramid",
      factTitle: "The Great Pyramid of Giza",
      factBody:
        "Built as a tomb for Pharaoh Khufu around 2560 BCE, the Great Pyramid was the tallest structure on Earth for over 3,800 years. It's made of roughly 2.3 million limestone blocks, some weighing as much as a small car.",
      xpReward: 15,
    },
    {
      id: "nile",
      label: "The Nile River",
      x: 55,
      y: 70,
      icon: "Waves",
      factTitle: "The Nile River",
      factBody:
        "Egypt's civilization existed because of the Nile. Every summer it flooded, leaving behind rich black soil perfect for farming. Egyptians called their land 'Kemet' — the Black Land — because of this fertile soil.",
      xpReward: 15,
    },
    {
      id: "pharaoh",
      label: "The Pharaoh's Throne",
      x: 75,
      y: 40,
      icon: "Crown",
      factTitle: "The Pharaoh",
      factBody:
        "Pharaohs weren't just kings — Egyptians believed they were living gods, specifically the god Horus in human form. A pharaoh's word was law, and their tombs were built to last for eternity.",
      xpReward: 15,
    },
    {
      id: "sphinx",
      label: "The Great Sphinx",
      x: 35,
      y: 35,
      icon: "Eye",
      factTitle: "The Great Sphinx",
      factBody:
        "Carved from a single piece of limestone, the Sphinx has the body of a lion and the head believed to represent Pharaoh Khafre. It has stood guard over the Giza plateau for over 4,500 years.",
      xpReward: 15,
    },
    {
      id: "hieroglyphs",
      label: "Hieroglyphic Wall",
      x: 88,
      y: 65,
      icon: "ScrollText",
      factTitle: "Hieroglyphics",
      factBody:
        "Egyptian writing used over 700 symbols called hieroglyphs. For centuries no one could read them — until 1822, when a scholar named Jean-François Champollion cracked the code using the Rosetta Stone.",
      xpReward: 15,
    },
  ],

  vocabulary: [
    { term: "Pharaoh", definition: "The king (or queen) of Ancient Egypt, believed to be part god." },
    { term: "Nile", definition: "The longest river in Africa, the lifeline of Ancient Egyptian civilization." },
    { term: "Hieroglyphics", definition: "A writing system using pictures and symbols instead of letters." },
    { term: "Mummification", definition: "The process of preserving a body after death for the afterlife." },
    { term: "Sarcophagus", definition: "A stone coffin, often decorated, used to hold a mummy." },
    { term: "Delta", definition: "The fan-shaped area where a river splits into channels before reaching the sea." },
  ],

  funFacts: [
    { id: "ff1", text: "Ancient Egyptians invented one of the earliest forms of toothpaste, made from crushed rock salt, mint, and pepper." },
    { id: "ff2", text: "Cleopatra lived closer in time to the invention of the iPhone than to the building of the Great Pyramid." },
    { id: "ff3", text: "Ancient Egyptians kept cats as sacred animals and could face serious punishment for harming one." },
    { id: "ff4", text: "Workers who built the pyramids were paid laborers, not slaves, and were given bread, beer, and medical care." },
  ],

  lessons: [
    {
      id: "lesson-1",
      title: "Gift of the Nile",
      bodyByGrade: {
        6: "Ancient Egypt grew up around one river: the Nile. Every year, the river flooded and left behind dark, rich soil. Farmers planted wheat and barley in this soil, and it grew so well that Egypt became one of the richest civilizations in the ancient world. Without the Nile, there would be no Egypt at all — just desert.",
        7: "The Nile River shaped every part of Egyptian life. Its annual flood, called the inundation, deposited nutrient-rich silt across the floodplain, enabling reliable agriculture in an otherwise arid region. This predictability allowed Egyptians to develop a calendar, plan harvests, and build a stable, long-lasting society.",
        8: "Ancient Egypt's civilization depended entirely on the Nile's predictable flood cycle. The river's annual inundation deposited fertile silt that made large-scale agriculture possible in a desert climate. This agricultural surplus freed up labor for specialization — allowing Egypt to develop writing, monumental architecture, and centralized government.",
        9: "The Nile functioned as both the ecological and administrative backbone of Egyptian civilization. Its predictable flood cycle enabled surplus agriculture, which in turn supported non-farming specialists — scribes, priests, architects, and officials — and made possible the centralized bureaucratic state that built the pyramids.",
        10: "Egypt's civilizational trajectory was fundamentally shaped by Nilotic hydrology. The river's predictable inundation cycle (unlike the erratic flooding of the Tigris-Euphrates) produced consistent agricultural surplus, enabling early state formation, labor specialization, and the administrative capacity required for large-scale monumental construction and centralized governance.",
      },
    },
    {
      id: "lesson-2",
      title: "The Pharaoh's Power",
      bodyByGrade: {
        6: "The pharaoh was the most powerful person in Egypt. People believed the pharaoh was connected to the gods, so whatever the pharaoh said had to be obeyed. Pharaohs owned all the land in Egypt and decided how it should be used.",
        7: "Pharaohs held absolute authority over Egypt, combining political and religious power. As the perceived link between gods and people, a pharaoh's decisions carried divine weight, giving them control over land, laws, the military, and massive building projects like temples and pyramids.",
        8: "The pharaoh's rule was legitimized through religious ideology — pharaohs were seen as the earthly embodiment of Horus and, after death, associated with Osiris. This fusion of political and religious authority allowed pharaohs to mobilize enormous resources and labor for state projects without significant internal challenge.",
        9: "Pharaonic authority rested on a theological framework that positioned the ruler as an intermediary between the divine and mortal realms. This ideological legitimacy, reinforced by a powerful priesthood, allowed for centralized control over Egypt's economy, labor allocation, and monumental construction programs across a 3,000-year span.",
        10: "The institution of the pharaoh represents one of history's most durable models of divine kingship, sustaining political stability across three millennia through the fusion of religious legitimacy and administrative control. This model enabled resource mobilization at a scale — exemplified by pyramid construction — that required both ideological consent and bureaucratic sophistication.",
      },
    },
  ],

  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "What river was essential to Ancient Egyptian civilization?",
      options: ["The Tigris", "The Nile", "The Amazon", "The Ganges"],
      correctIndex: 1,
      explanation: "The Nile's yearly floods created fertile soil that let Egyptian farming — and civilization — thrive.",
      xpReward: 10,
    },
    {
      id: "q2",
      type: "true-false",
      prompt: "Egyptians believed the pharaoh was connected to the gods.",
      options: ["True", "False"],
      correctIndex: 0,
      explanation: "Pharaohs were seen as living gods, most often linked to Horus.",
      xpReward: 10,
    },
    {
      id: "q3",
      type: "multiple-choice",
      prompt: "What is the Egyptian writing system called?",
      options: ["Cuneiform", "Calligraphy", "Hieroglyphics", "Runes"],
      correctIndex: 2,
      explanation: "Hieroglyphics used over 700 pictorial symbols.",
      xpReward: 10,
    },
    {
      id: "q4",
      type: "fill-blank",
      prompt: "Fill in the blank:",
      template: "The process of preserving a body for the afterlife is called {blank}.",
      answer: "mummification",
      acceptableAnswers: ["mummification", "mummifying"],
      explanation: "Mummification preserved the body so the soul could recognize it in the afterlife.",
      xpReward: 10,
    },
    {
      id: "q5",
      type: "ordering",
      prompt: "Put these steps of Egyptian pyramid-building in the correct order.",
      items: [
        "Quarry and transport limestone blocks",
        "Level and prepare the foundation",
        "Stack blocks using ramps and levers",
        "Cap the pyramid with a golden capstone",
      ],
      correctOrder: [
        "Level and prepare the foundation",
        "Quarry and transport limestone blocks",
        "Stack blocks using ramps and levers",
        "Cap the pyramid with a golden capstone",
      ],
      explanation: "Builders leveled the site first, then brought in stone, stacked it, and finished with the capstone.",
      xpReward: 15,
    },
    {
      id: "q6",
      type: "matching",
      prompt: "Match each term to its meaning.",
      pairs: [
        { left: "Pharaoh", right: "Ruler believed to be part god" },
        { left: "Nile", right: "River that made farming possible" },
        { left: "Sarcophagus", right: "Stone coffin for a mummy" },
        { left: "Hieroglyphics", right: "Egyptian picture-writing" },
      ],
      explanation: "Each term connects directly to a core part of daily and religious life in Egypt.",
      xpReward: 15,
    },
  ],

  miniGame: {
    id: "pyramid-builder",
    type: "sequence-builder",
    title: "Build the Great Pyramid",
    instructions:
      "Tap blocks largest to smallest to stack the pyramid correctly before the sun sets.",
    xpReward: 40,
    coinReward: 30,
    items: [
      { id: "b1", label: "Massive Foundation Block", order: 1 },
      { id: "b2", label: "Large Base Block", order: 2 },
      { id: "b3", label: "Mid-Tier Block", order: 3 },
      { id: "b4", label: "Upper Block", order: 4 },
      { id: "b5", label: "Golden Capstone", order: 5 },
    ],
  },

  artifact: {
    id: "egyptian-vase",
    name: "Egyptian Canopic Vase",
    description: "A ceremonial vase used to preserve organs during mummification, decorated with the god Horus.",
    icon: "Amphora",
    rarity: "rare",
  },

  badge: {
    id: "badge-pyramid-restorer",
    name: "Pyramid Restorer",
    description: "Restored the Ancient Egypt chapter of the timeline.",
    icon: "Award",
  },
};
