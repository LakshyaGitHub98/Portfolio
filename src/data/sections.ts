export const sections = [
  { id: "hero", label: "Intro" },
  { id: "projects", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "engineering", label: "Engineering" },
  { id: "stack", label: "Stack" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

export const chapterLinks = sections.filter(({ id }) => id !== "hero" && id !== "stack");
