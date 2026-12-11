const capabilities = [
  {
    title: "AI & Automation",
    description:
      "LLMs, agents, tool-calling, RAG pipelines, and workflow automation, turning complex AI primitives into systems that run themselves.",
  },
  {
    title: "Backend",
    description:
      "Python, FastAPI, Node.js, Express, REST APIs, auth, building the infrastructure that intelligent platforms run on.",
  },
  {
    title: "Frontend",
    description:
      "React, Next.js, TypeScript, Tailwind, clean interfaces that make complex systems feel simple.",
  },
  {
    title: "Systems",
    description:
      "Architecture, data flow, OS fundamentals, networking, understanding what's happening beneath the interface.",
  },
];

export default function Engineering() {
  return (
    <section id="engineering" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <h2>What I engineer</h2>

        <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {capabilities.map(({ title, description }) => (
            <div key={title} className="border-t border-steel pt-4">
              <h3 className="text-bone">{title}</h3>
              <p className="mt-2 text-fog leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
