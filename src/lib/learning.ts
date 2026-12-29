// CONTENT GUIDE: question examples, placement rules, learning paths, then lessons.
// Live assessment questions come from the online question studio, not this array.
export type Level = "Foundations" | "Systems" | "Advanced";
export type Question = {
  id: string;
  prompt: string;
  options: string[];
  correct: number; // Answer position: 0 = A, 1 = B, 2 = C, 3 = D.
  group: "basic" | "deeper";
  explanation: string;
};
// Starter examples used by the placement tests. Edit live questions in /questions.
export const questions: Question[] = [
  {
    id: "1",
    prompt: "Which action comes first in the waste hierarchy?",
    options: [
      "Recycle everything",
      "Prevent waste in the first place",
      "Send waste to landfill",
      "Burn waste",
    ],
    correct: 1,
    group: "basic",
    explanation:
      "Prevention comes before reuse, recycling, recovery and disposal. The best waste is waste we never create.",
  },
  {
    id: "2",
    prompt: "What should you do with food scraps when suitable facilities are available?",
    options: ["Mix them with glass", "Put them in a river", "Compost them", "Burn them at home"],
    correct: 2,
    group: "basic",
    explanation: "Composting turns suitable organic waste into a useful soil amendment.",
  },
  {
    id: "3",
    prompt: "Why should recyclables be kept free of food residue?",
    options: [
      "To reduce contamination",
      "To make them heavier",
      "To change their colour",
      "To stop all recycling",
    ],
    correct: 0,
    group: "basic",
    explanation:
      "Food residue can contaminate other materials and make recycling harder. Follow your local collection rules.",
  },
  {
    id: "4",
    prompt: "Where should an old laptop go?",
    options: [
      "An ordinary litter bin",
      "An approved e-waste collection point",
      "A compost pile",
      "A stormwater drain",
    ],
    correct: 1,
    group: "basic",
    explanation:
      "Electronics contain valuable materials and potentially hazardous substances. Use an approved e-waste collection service.",
  },
  {
    id: "5",
    prompt: "What is the main aim of a circular economy?",
    options: [
      "Use materials once",
      "Increase landfill capacity",
      "Keep products and materials in use",
      "Replace reuse with disposal",
    ],
    correct: 2,
    group: "deeper",
    explanation:
      "Circular approaches design out waste and keep products and materials in use through repair, reuse and recovery.",
  },
  {
    id: "6",
    prompt: "What does extended producer responsibility ask producers to do?",
    options: [
      "Share responsibility for products after use",
      "Ignore packaging waste",
      "Only reduce prices",
      "Make all waste biodegradable",
    ],
    correct: 0,
    group: "deeper",
    explanation:
      "Extended producer responsibility makes producers responsible for aspects of the post-consumer stage of their products.",
  },
  {
    id: "7",
    prompt: "Why include informal reclaimers in waste-system planning?",
    options: [
      "They replace all municipal services",
      "They only collect food",
      "They do not influence recycling",
      "They recover materials and have practical expertise",
    ],
    correct: 3,
    group: "deeper",
    explanation:
      "Reclaimers recover valuable materials. Inclusive planning recognises their contribution, expertise and livelihoods.",
  },
  {
    id: "8",
    prompt: "Which measure best compares two waste-prevention projects?",
    options: [
      "The colour of their bins",
      "Material avoided and impacts across the life cycle",
      "The number of posters printed",
      "Only the size of a landfill",
    ],
    correct: 1,
    group: "deeper",
    explanation:
      "Measure the waste prevented and consider environmental impacts across production, use and end of life.",
  },
];
export function placement(bank: Question[], answers: Record<string, number>): Level {
  // Pass each group with at least 75% correct. An empty group is not a pass.
  function passedGroup(group: Question["group"]): boolean {
    const groupQuestions = bank.filter((question) => question.group === group);
    if (groupQuestions.length === 0) return false;

    const correctAnswers = groupQuestions.filter(
      (question) => answers[question.id] === question.correct,
    ).length;
    return correctAnswers / groupQuestions.length >= 0.75;
  }

  if (!passedGroup("basic")) return "Foundations";
  if (!passedGroup("deeper")) return "Systems";
  return "Advanced";
}
// The cards shown on the home page and lesson library.
export const paths = [
  {
    level: "Foundations" as Level,
    number: "01",
    title: "Start with the essentials.",
    description:
      "Understand what waste is, where it goes, and the everyday choices that make a difference.",
    icon: "sprout",
    topics: ["Understanding waste", "The waste hierarchy", "Sorting & recycling"],
    time: "25 min",
    theme: "foundations",
  },
  {
    level: "Systems" as Level,
    number: "02",
    title: "See the bigger picture.",
    description:
      "Explore how waste systems work, who is involved, and how we can make them better.",
    icon: "cycle",
    topics: ["The circular economy", "Waste in South Africa", "People & systems"],
    time: "35 min",
    theme: "systems",
  },
  {
    level: "Advanced" as Level,
    number: "03",
    title: "Turn knowledge into impact.",
    description:
      "Connect policy, design, and innovation to build solutions for a less wasteful world.",
    icon: "earth",
    topics: ["Policy & responsibility", "Life-cycle thinking", "Designing for change"],
    time: "45 min",
    theme: "advanced",
  },
];
// To add a lesson, copy one object below and give it a unique id.
// Use an existing level so the lesson appears in the matching learning path.
export const lessons = [
  {
    id: "understanding-waste",
    level: "Foundations",
    title: "Understanding waste",
    text: "Waste is material we discard because we no longer need or want it. But what is waste to one person can be a resource to another. Think of a glass jar: thrown away, it is waste; reused for storage, it remains useful.",
    task: "List five things you threw away yesterday. Which could you avoid, reuse or repair?",
  },
  {
    id: "waste-hierarchy",
    level: "Foundations",
    title: "The waste hierarchy",
    text: "Start with prevention: buy only what you need and choose durable products. Next, reuse and repair. Recycle materials that your local service accepts. Recovery and disposal come later. Recycling is useful, but it is not a substitute for avoiding waste.",
    task: "Choose one disposable item you use on campus. Make a plan to replace it with a reusable option.",
  },
  {
    id: "sorting-recycling",
    level: "Foundations",
    title: "Sorting & recycling",
    text: "Separate materials according to your local collection rules. Keep recyclable packaging empty and free of food residue. Do not assume every plastic is accepted. Batteries and electronics need dedicated collection points, not ordinary recycling bins.",
    task: "Find your campus recycling rules and identify one item that is commonly placed in the wrong bin.",
  },
  {
    id: "circular-economy",
    level: "Systems",
    title: "The circular economy",
    text: "A linear economy takes, makes and discards. A circular economy seeks to prevent waste, circulate products and materials, and regenerate nature. Repair services, refill systems and shared equipment can keep resources useful for longer.",
    task: "Map the journey of a takeaway cup. Where could a refill or return system change that journey?",
  },
  {
    id: "south-africa",
    level: "Systems",
    title: "Waste in South Africa",
    text: "Waste services and recycling options vary across South African municipalities and campuses. Informal reclaimers collect and sort valuable materials and contribute to recycling. A good local solution starts by understanding available services and including the people who already recover resources.",
    task: "Investigate your municipality’s collection services. Identify a local recycling or reclaimer organisation.",
  },
  {
    id: "people-systems",
    level: "Systems",
    title: "People & systems",
    text: "Waste is not just a bin problem. Households, students, businesses, municipalities, producers and reclaimers all shape what happens to materials. Effective systems combine convenient infrastructure, clear information and fair participation.",
    task: "Draw a stakeholder map for your campus waste system. Who makes decisions, and who is missing from the conversation?",
  },
  {
    id: "policy",
    level: "Advanced",
    title: "Policy & responsibility",
    text: "Extended producer responsibility places obligations on producers for aspects of products after consumers use them. Policy can support collection and recovery, but outcomes depend on implementation, transparent reporting and participation. Consult current South African environmental regulations for specific legal requirements.",
    task: "Choose a packaging product. Identify what its producer, user and local authority can each do to reduce its waste.",
  },
  {
    id: "life-cycle",
    level: "Advanced",
    title: "Life-cycle thinking",
    text: "A product’s impacts begin before purchase and continue after disposal. Consider raw materials, manufacturing, transport, use and end of life. A reusable product is not automatically better in every situation: durability, number of uses, cleaning and transport matter.",
    task: "Compare a reusable bottle with a single-use bottle. List the information you would need for a fair comparison.",
  },
  {
    id: "designing-change",
    level: "Advanced",
    title: "Designing for change",
    text: "Start with a specific waste problem and understand why it occurs. Design a small intervention, test it with the people affected, and measure results. Track material avoided or recovered, not just participation. Improve your approach using feedback.",
    task: "Design a one-week campus waste-prevention experiment. Set a baseline, a measurable goal and a way to collect feedback.",
  },
];
// Shared page titles and descriptions. Each page supplies its own wording.
export function metadata(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | WasteWise` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | WasteWise` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
