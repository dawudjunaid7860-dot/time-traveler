import { ChapterMeta } from "@/types";

// Full 50-chapter timeline structure. Only "ancient-egypt" has full ChapterContent
// authored in this pass (see /src/data/chapters/ancient-egypt.ts). Every other
// chapter is a structural placeholder ready for content to be dropped in using
// the same shape — see /src/data/chapters/_template.ts.

export const TIMELINE: ChapterMeta[] = [
  { id: "dinosaurs", index: 1, era: "Prehistoric", title: "Dinosaurs", tagline: "Face the giants of the ancient earth", yearLabel: "230–66 Million Years Ago", colorAccent: "#4ADE80", icon: "Bone", status: "unlocked" },
  { id: "ice-age", index: 2, era: "Prehistoric", title: "Ice Age", tagline: "Survive a frozen world", yearLabel: "2.6M–10,000 BCE", colorAccent: "#7DD3FC", icon: "Snowflake", status: "locked" },
  { id: "early-humans", index: 3, era: "Prehistoric", title: "Early Humans", tagline: "The first sparks of humanity", yearLabel: "300,000 BCE", colorAccent: "#D97757", icon: "Footprints", status: "locked" },
  { id: "stone-age", index: 4, era: "Prehistoric", title: "Stone Age", tagline: "Tools that changed everything", yearLabel: "3.3M–3,300 BCE", colorAccent: "#A8A29E", icon: "Hammer", status: "locked" },
  { id: "mesopotamia", index: 5, era: "Ancient Civilizations", title: "Mesopotamia", tagline: "The cradle of civilization", yearLabel: "3,500–539 BCE", colorAccent: "#F0B429", icon: "Landmark", status: "locked" },
  { id: "ancient-egypt", index: 6, era: "Ancient Civilizations", title: "Ancient Egypt", tagline: "Pyramids, pharaohs, and the Nile", yearLabel: "3,100–30 BCE", colorAccent: "#F0B429", icon: "Pyramid", status: "locked" },
  { id: "ancient-nubia", index: 7, era: "Ancient Civilizations", title: "Ancient Nubia", tagline: "Kingdoms of gold along the Nile", yearLabel: "2,500 BCE–350 CE", colorAccent: "#EA580C", icon: "Crown", status: "locked" },
  { id: "ancient-india", index: 8, era: "Ancient Civilizations", title: "Ancient India", tagline: "Cities of the Indus Valley", yearLabel: "3,300–500 BCE", colorAccent: "#FB923C", icon: "Landmark", status: "locked" },
  { id: "ancient-china", index: 9, era: "Ancient Civilizations", title: "Ancient China", tagline: "Dynasties and the Great Wall", yearLabel: "2,070 BCE–220 CE", colorAccent: "#DC2626", icon: "Wall", status: "locked" },
  { id: "ancient-greece", index: 10, era: "Classical Antiquity", title: "Ancient Greece", tagline: "The birthplace of democracy", yearLabel: "800–146 BCE", colorAccent: "#2DD4BF", icon: "Columns", status: "locked" },
  { id: "sparta", index: 11, era: "Classical Antiquity", title: "Sparta", tagline: "The warrior city-state", yearLabel: "650–192 BCE", colorAccent: "#B91C1C", icon: "Shield", status: "locked" },
  { id: "athens", index: 12, era: "Classical Antiquity", title: "Athens", tagline: "Philosophy and the Acropolis", yearLabel: "508–322 BCE", colorAccent: "#2DD4BF", icon: "Columns", status: "locked" },
  { id: "alexander-the-great", index: 13, era: "Classical Antiquity", title: "Alexander the Great", tagline: "An empire spanning three continents", yearLabel: "356–323 BCE", colorAccent: "#EAB308", icon: "Swords", status: "locked" },
  { id: "ancient-rome", index: 14, era: "Classical Antiquity", title: "Ancient Rome", tagline: "Legions, senators, and empire", yearLabel: "753 BCE–476 CE", colorAccent: "#B91C1C", icon: "Landmark", status: "locked" },
  { id: "vikings", index: 15, era: "Medieval World", title: "Vikings", tagline: "Raiders and explorers of the north", yearLabel: "793–1066 CE", colorAccent: "#3B82F6", icon: "Ship", status: "locked" },
  { id: "castles", index: 16, era: "Medieval World", title: "Castles", tagline: "Fortresses of stone and strategy", yearLabel: "1066–1500 CE", colorAccent: "#78716C", icon: "Castle", status: "locked" },
  { id: "knights", index: 17, era: "Medieval World", title: "Knights", tagline: "Chivalry and the code of honor", yearLabel: "1100–1500 CE", colorAccent: "#94A3B8", icon: "Shield", status: "locked" },
  { id: "medieval-europe", index: 18, era: "Medieval World", title: "Medieval Europe", tagline: "Kings, plagues, and cathedrals", yearLabel: "500–1500 CE", colorAccent: "#78716C", icon: "Landmark", status: "locked" },
  { id: "samurai", index: 19, era: "Medieval World", title: "Samurai", tagline: "Warriors of feudal Japan", yearLabel: "1185–1868 CE", colorAccent: "#DC2626", icon: "Swords", status: "locked" },
  { id: "mongol-empire", index: 20, era: "Medieval World", title: "Mongol Empire", tagline: "The largest land empire in history", yearLabel: "1206–1368 CE", colorAccent: "#A16207", icon: "Horse", status: "locked" },
  { id: "marco-polo", index: 21, era: "Medieval World", title: "Marco Polo", tagline: "A merchant's journey along the Silk Road", yearLabel: "1271–1295 CE", colorAccent: "#F0B429", icon: "Map", status: "locked" },
  { id: "renaissance", index: 22, era: "Renaissance", title: "Renaissance", tagline: "A rebirth of art and ideas", yearLabel: "1300–1600 CE", colorAccent: "#C084FC", icon: "Palette", status: "locked" },
  { id: "leonardo-da-vinci", index: 23, era: "Renaissance", title: "Leonardo da Vinci", tagline: "Painter, inventor, visionary", yearLabel: "1452–1519 CE", colorAccent: "#C084FC", icon: "Lightbulb", status: "locked" },
  { id: "age-of-exploration", index: 24, era: "Renaissance", title: "Age of Exploration", tagline: "Charting the unknown seas", yearLabel: "1400–1600 CE", colorAccent: "#0EA5E9", icon: "Compass", status: "locked" },
  { id: "christopher-columbus", index: 25, era: "Renaissance", title: "Christopher Columbus", tagline: "A voyage that changed two worlds", yearLabel: "1492 CE", colorAccent: "#0EA5E9", icon: "Ship", status: "locked" },
  { id: "native-americans", index: 26, era: "The Americas", title: "Native Americans", tagline: "Nations, cultures, and traditions", yearLabel: "15,000 BCE–present", colorAccent: "#EA580C", icon: "Feather", status: "locked" },
  { id: "mayans", index: 27, era: "The Americas", title: "Mayans", tagline: "Astronomers of the rainforest", yearLabel: "2,000 BCE–1,500 CE", colorAccent: "#16A34A", icon: "Pyramid", status: "locked" },
  { id: "aztecs", index: 28, era: "The Americas", title: "Aztecs", tagline: "The city built on a lake", yearLabel: "1,300–1,521 CE", colorAccent: "#16A34A", icon: "Sun", status: "locked" },
  { id: "incas", index: 29, era: "The Americas", title: "Incas", tagline: "Masters of the mountains", yearLabel: "1,438–1,533 CE", colorAccent: "#059669", icon: "Mountain", status: "locked" },
  { id: "jamestown", index: 30, era: "Colonial America", title: "Jamestown", tagline: "The first permanent English colony", yearLabel: "1607 CE", colorAccent: "#B45309", icon: "Home", status: "locked" },
  { id: "13-colonies", index: 31, era: "Colonial America", title: "13 Colonies", tagline: "A new society takes root", yearLabel: "1607–1776 CE", colorAccent: "#B45309", icon: "Flag", status: "locked" },
  { id: "american-revolution", index: 32, era: "Colonial America", title: "American Revolution", tagline: "The fight for independence", yearLabel: "1775–1783 CE", colorAccent: "#2563EB", icon: "Flag", status: "locked" },
  { id: "george-washington", index: 33, era: "Colonial America", title: "George Washington", tagline: "The first president", yearLabel: "1732–1799 CE", colorAccent: "#2563EB", icon: "User", status: "locked" },
  { id: "constitution", index: 34, era: "Colonial America", title: "Constitution", tagline: "The blueprint for a nation", yearLabel: "1787 CE", colorAccent: "#2563EB", icon: "ScrollText", status: "locked" },
  { id: "lewis-and-clark", index: 35, era: "Westward Expansion", title: "Lewis and Clark", tagline: "Mapping the American West", yearLabel: "1804–1806 CE", colorAccent: "#65A30D", icon: "Map", status: "locked" },
  { id: "wild-west", index: 36, era: "Westward Expansion", title: "Wild West", tagline: "Frontier towns and railroads", yearLabel: "1865–1895 CE", colorAccent: "#B45309", icon: "Mountain", status: "locked" },
  { id: "industrial-revolution", index: 37, era: "Modern Transformation", title: "Industrial Revolution", tagline: "Machines reshape the world", yearLabel: "1760–1840 CE", colorAccent: "#57534E", icon: "Cog", status: "locked" },
  { id: "titanic", index: 38, era: "Modern Transformation", title: "Titanic", tagline: "The ship that couldn't sink", yearLabel: "1912 CE", colorAccent: "#0EA5E9", icon: "Ship", status: "locked" },
  { id: "world-war-i", index: 39, era: "World Wars", title: "World War I", tagline: "The war that changed everything", yearLabel: "1914–1918 CE", colorAccent: "#57534E", icon: "Swords", status: "locked" },
  { id: "roaring-twenties", index: 40, era: "World Wars", title: "Roaring Twenties", tagline: "Jazz, culture, and change", yearLabel: "1920–1929 CE", colorAccent: "#F0B429", icon: "Music", status: "locked" },
  { id: "great-depression", index: 41, era: "World Wars", title: "Great Depression", tagline: "Resilience in hard times", yearLabel: "1929–1939 CE", colorAccent: "#78716C", icon: "TrendingDown", status: "locked" },
  { id: "world-war-ii", index: 42, era: "World Wars", title: "World War II", tagline: "A world at war", yearLabel: "1939–1945 CE", colorAccent: "#57534E", icon: "Swords", status: "locked" },
  { id: "civil-rights-movement", index: 43, era: "Modern America", title: "Civil Rights Movement", tagline: "The fight for equality", yearLabel: "1954–1968 CE", colorAccent: "#7C3AED", icon: "Users", status: "locked" },
  { id: "space-race", index: 44, era: "Modern America", title: "Space Race", tagline: "Racing to the stars", yearLabel: "1955–1972 CE", colorAccent: "#1E3A8A", icon: "Rocket", status: "locked" },
  { id: "moon-landing", index: 45, era: "Modern America", title: "Moon Landing", tagline: "One giant leap for mankind", yearLabel: "1969 CE", colorAccent: "#1E3A8A", icon: "Rocket", status: "locked" },
  { id: "computers", index: 46, era: "Digital Age", title: "Computers", tagline: "The machines that think", yearLabel: "1940s–present", colorAccent: "#2DD4BF", icon: "Cpu", status: "locked" },
  { id: "internet", index: 47, era: "Digital Age", title: "Internet", tagline: "Connecting the world", yearLabel: "1969–present", colorAccent: "#2DD4BF", icon: "Globe", status: "locked" },
  { id: "artificial-intelligence", index: 48, era: "Digital Age", title: "Artificial Intelligence", tagline: "Teaching machines to learn", yearLabel: "1950s–present", colorAccent: "#8B5CF6", icon: "Brain", status: "locked" },
  { id: "modern-world", index: 49, era: "Digital Age", title: "Modern World", tagline: "The world you live in today", yearLabel: "2000s–present", colorAccent: "#F0B429", icon: "Globe2", status: "locked" },
  { id: "future-of-humanity", index: 50, era: "Digital Age", title: "Future of Humanity", tagline: "What comes next is up to you", yearLabel: "The Future", colorAccent: "#2DD4BF", icon: "Sparkles", status: "locked" },
];

export function getChapterMeta(id: string): ChapterMeta | undefined {
  return TIMELINE.find((c) => c.id === id);
}

export function getNextChapter(id: string): ChapterMeta | undefined {
  const current = getChapterMeta(id);
  if (!current) return undefined;
  return TIMELINE.find((c) => c.index === current.index + 1);
}

export const ERAS = Array.from(new Set(TIMELINE.map((c) => c.era)));
