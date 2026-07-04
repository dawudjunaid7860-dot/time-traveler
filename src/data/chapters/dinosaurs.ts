import { ChapterContent } from "@/types";

export const dinosaurs: ChapterContent = {
  id: "dinosaurs",
  index: 1,
  era: "Prehistoric",
  title: "Dinosaurs",
  tagline: "Face the giants of the ancient earth",
  yearLabel: "230–66 Million Years Ago",
  colorAccent: "#4ADE80",
  icon: "Bone",
  status: "unlocked",
  xpTotal: 440,
  coinTotal: 130,

  introNarration:
    "The ground shakes. The timeline flickers — an entire era is being erased, one footprint at a time. Step through the portal, Time Traveler. The Age of Dinosaurs needs you.",

  hotspots: [
    {
      id: "trex-fossil",
      label: "T-Rex Fossil",
      x: 25,
      y: 55,
      icon: "Bone",
      factTitle: "Tyrannosaurus Rex",
      factBody:
        "Tyrannosaurus Rex lived right at the very end of the dinosaur age, about 68 to 66 million years ago. Despite its huge size, its arms were surprisingly short — but its bite was one of the most powerful of any land animal ever discovered.",
      xpReward: 15,
    },
    {
      id: "volcano",
      label: "Volcanic Plains",
      x: 60,
      y: 30,
      icon: "Mountain",
      factTitle: "A Restless Planet",
      factBody:
        "During the Cretaceous period, massive volcanic activity — especially the Deccan Traps in what is now India — pumped huge amounts of gas into the atmosphere, changing the climate dinosaurs had adapted to for millions of years.",
      xpReward: 15,
    },
    {
      id: "impact-crater",
      label: "Impact Crater",
      x: 80,
      y: 60,
      icon: "CircleDot",
      factTitle: "The Chicxulub Impact",
      factBody:
        "About 66 million years ago, an asteroid roughly 10 kilometers wide struck the coast of what is now Mexico. The impact released more energy than billions of nuclear bombs and is the leading explanation for why the dinosaurs went extinct.",
      xpReward: 15,
    },
    {
      id: "triceratops-herd",
      label: "Triceratops Herd",
      x: 40,
      y: 75,
      icon: "Footprints",
      factTitle: "Triceratops",
      factBody:
        "Triceratops was a plant-eater with three horns and a large bony frill. Fossil evidence suggests they may have lived and traveled in herds, using their horns mostly for defense against predators like T-Rex.",
      xpReward: 15,
    },
    {
      id: "dig-site",
      label: "Fossil Dig Site",
      x: 15,
      y: 20,
      icon: "Shovel",
      factTitle: "Digging Up the Past",
      factBody:
        "Everything we know about dinosaurs comes from fossils — bones, footprints, and even preserved skin turned to stone over millions of years. Paleontologists carefully excavate these remains, sometimes spending years on a single skeleton.",
      xpReward: 15,
    },
  ],

  vocabulary: [
    { term: "Fossil", definition: "The preserved remains or traces of an ancient living thing, usually turned to stone." },
    { term: "Extinction", definition: "When every member of a species has died out and none remain alive." },
    { term: "Paleontologist", definition: "A scientist who studies fossils to learn about ancient life." },
    { term: "Carnivore", definition: "An animal that eats mainly meat." },
    { term: "Herbivore", definition: "An animal that eats mainly plants." },
    { term: "Cretaceous", definition: "The last period of the dinosaur age, ending about 66 million years ago." },
  ],

  funFacts: [
    { id: "ff1", text: "Birds are considered living dinosaurs by most scientists today — they descended directly from small feathered theropods." },
    { id: "ff2", text: "Some dinosaurs, like Microraptor, were smaller than a modern chicken." },
    { id: "ff3", text: "The 'age of dinosaurs' lasted over 165 million years — humans have only existed for about 300,000 years." },
    { id: "ff4", text: "Many meat-eating dinosaurs, possibly including young T-Rex, are now believed to have had feathers." },
  ],

  lessons: [
    {
      id: "lesson-1",
      title: "The Age of Dinosaurs",
      bodyByGrade: {
        6: "Dinosaurs ruled the Earth for a very long time — about 165 million years! Scientists divide this time into three periods: the Triassic, the Jurassic, and the Cretaceous. Dinosaurs started small during the Triassic period and grew into the giants we know, like Brachiosaurus and T-Rex, by the Jurassic and Cretaceous periods.",
        7: "The 'age of dinosaurs' is divided into three periods: Triassic, Jurassic, and Cretaceous, spanning roughly 165 million years. Dinosaurs first appeared in the Triassic as relatively small animals and diversified dramatically over time, eventually including massive herbivores and apex predators by the Cretaceous.",
        8: "Dinosaurs dominated terrestrial ecosystems across the Mesozoic Era, divided into the Triassic, Jurassic, and Cretaceous periods. Early dinosaurs in the Triassic were modest in size; over tens of millions of years, they diversified into an enormous range of body plans, ecological niches, and sizes, culminating in the giant sauropods and theropods of the later periods.",
        9: "Across roughly 165 million years spanning the Triassic, Jurassic, and Cretaceous periods, dinosaurs underwent extensive adaptive radiation — diversifying from small Triassic ancestors into the ecologically dominant, morphologically varied group that occupied nearly every terrestrial niche by the Cretaceous.",
        10: "The Mesozoic dinosaur radiation, spanning the Triassic through Cretaceous periods, represents one of the most extensive adaptive radiations in vertebrate history — a roughly 165-million-year span in which an initially modest clade diversified into the dominant terrestrial megafauna of their era, reshaping ecosystems through both herbivorous and predatory dominance.",
      },
    },
    {
      id: "lesson-2",
      title: "The Day the Dinosaurs Disappeared",
      bodyByGrade: {
        6: "About 66 million years ago, something terrible happened: a giant asteroid — a huge space rock — crashed into Earth. It caused fires, huge waves, and blocked out the sun with dust and ash for years. Most plants died, and without plants, most animals — including all the non-bird dinosaurs — died too.",
        7: "Around 66 million years ago, a massive asteroid impact near what is now Mexico triggered catastrophic environmental changes: wildfires, tsunamis, and a dust cloud that blocked sunlight for years. This collapsed plant life worldwide, causing a chain reaction that wiped out roughly 75% of all species on Earth, including all non-avian dinosaurs.",
        8: "The Cretaceous-Paleogene extinction event, around 66 million years ago, was likely triggered by a massive asteroid impact at Chicxulub, combined with existing stress from volcanic activity. The impact threw enough debris into the atmosphere to block sunlight for an extended period, collapsing photosynthesis-dependent food chains and causing the extinction of roughly three-quarters of Earth's species, including all non-avian dinosaurs.",
        9: "The K-Pg extinction event resulted from a convergence of catastrophic stressors: the Chicxulub asteroid impact and ongoing Deccan Traps volcanism. The impact's atmospheric debris is thought to have induced an 'impact winter,' collapsing global photosynthesis and cascading through food webs — eliminating non-avian dinosaurs while avian dinosaurs (birds) and various other lineages survived.",
        10: "The Cretaceous-Paleogene boundary extinction reflects a compound catastrophe: bolide impact at Chicxulub layered atop pre-existing environmental stress from Deccan Traps volcanism. The resulting impact winter is hypothesized to have disrupted primary productivity at a scale sufficient to collapse most terrestrial and marine food webs, selectively eliminating non-avian dinosaurs while permitting survival of smaller, generalist, and avian lineages — a case study in how compounding environmental shocks, not single causes, often drive mass extinction.",
      },
    },
  ],

  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "Which period came first in the age of dinosaurs?",
      options: ["Cretaceous", "Jurassic", "Triassic", "Ice Age"],
      correctIndex: 2,
      explanation: "The Triassic period came first, followed by the Jurassic, then the Cretaceous.",
      xpReward: 10,
    },
    {
      id: "q2",
      type: "true-false",
      prompt: "All dinosaurs were meat-eating carnivores.",
      options: ["True", "False"],
      correctIndex: 1,
      explanation: "Many dinosaurs, like Triceratops and Brachiosaurus, were herbivores that ate only plants.",
      xpReward: 10,
    },
    {
      id: "q3",
      type: "multiple-choice",
      prompt: "What do scientists who study fossils call themselves?",
      options: ["Archaeologists", "Paleontologists", "Geologists", "Biologists"],
      correctIndex: 1,
      explanation: "Paleontologists specialize in studying fossils and ancient life.",
      xpReward: 10,
    },
    {
      id: "q4",
      type: "fill-blank",
      prompt: "Fill in the blank:",
      template: "Most scientists believe the dinosaurs went extinct after a giant {blank} struck Earth.",
      answer: "asteroid",
      acceptableAnswers: ["asteroid", "meteor", "meteorite"],
      explanation: "A massive asteroid impact near Chicxulub, Mexico, is the leading explanation for the extinction.",
      xpReward: 10,
    },
    {
      id: "q5",
      type: "ordering",
      prompt: "Put these dinosaur periods in the correct chronological order.",
      items: ["Cretaceous Period", "Triassic Period", "Jurassic Period"],
      correctOrder: ["Triassic Period", "Jurassic Period", "Cretaceous Period"],
      explanation: "Triassic came first, then Jurassic, then Cretaceous — the age of dinosaurs ended at the close of the Cretaceous.",
      xpReward: 15,
    },
    {
      id: "q6",
      type: "matching",
      prompt: "Match each term to its meaning.",
      pairs: [
        { left: "Fossil", right: "Preserved remains turned to stone" },
        { left: "Herbivore", right: "An animal that eats only plants" },
        { left: "Carnivore", right: "An animal that eats mainly meat" },
        { left: "Paleontologist", right: "A scientist who studies fossils" },
      ],
      explanation: "These four terms come up constantly when studying prehistoric life.",
      xpReward: 15,
    },
  ],

  miniGame: {
    id: "outrun-the-trex",
    type: "reflex-tap",
    title: "Outrun the T-Rex",
    instructions: "Time your dash! Tap when the marker crosses the green zone to gain distance from the T-Rex.",
    xpReward: 40,
    coinReward: 30,
    rounds: 4,
  },

  artifact: {
    id: "raptor-claw",
    name: "Fossilized Raptor Claw",
    description: "A curved, razor-sharp claw from a small predatory dinosaur, preserved almost perfectly in sedimentary rock.",
    icon: "Bone",
    rarity: "rare",
  },

  badge: {
    id: "badge-dino-survivor",
    name: "Dino Survivor",
    description: "Restored the Dinosaurs chapter of the timeline.",
    icon: "Award",
  },
};
