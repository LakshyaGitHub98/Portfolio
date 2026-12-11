import { experience } from "@/data/experience";

export default function Experience() {
  if (!experience) return null;

  return (
    <section id="experience" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <h2>Experience</h2>

        <div className="mt-10 grid gap-x-12 gap-y-2 border-t border-steel pt-6 md:max-w-3xl md:grid-cols-[10rem_1fr]">
          <p className="font-mono text-sm text-fog">{experience.period}</p>
          <h3 className="text-bone text-2xl">{experience.role}</h3>
          <p className="text-fog md:col-start-2">
            <a
              href={experience.companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-copper transition-colors duration-200"
            >
              {experience.company}
            </a>
          </p>
          <p className="mt-2 text-fog leading-relaxed md:col-start-2">
            {experience.description}
          </p>
        </div>
      </div>
    </section>
  );
}
