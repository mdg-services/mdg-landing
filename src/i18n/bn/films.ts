import type { films as EN } from "../en/films";

/* The home page's film section in Bengali. The films themselves are in Hindi, with Hindi subtitles. */
export const films: typeof EN = {
  sectionAria: "আমাদের film",
  eyebrow: "film দেখুন",
  heading: "দেখুন, Dealer's Kavach আপনার pump-এর জন্য কী করে।",
  intro: "হিন্দিতে দুটি film, হিন্দি subtitle-সহ। যে কোনো ফোনে চলে, কোনো app লাগে না।",
  short: {
    title: "40 সেকেন্ডে",
    note: "এক ঝলকে দেখা",
  },
  full: {
    title: "পুরো film",
    note: "{min} মিনিট, {chapters}টি chapter",
  },
};
