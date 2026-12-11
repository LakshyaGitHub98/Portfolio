import { projects, type Project } from "@/data/projects";
import { projectSlug } from "@/lib/utils";
import CaseStudyTabs from "@/components/CaseStudyTabs";
import DiaPredictPipeline from "@/components/DiaPredictPipeline";

function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  const slug = projectSlug(project.name);
  return (
    <article id={`project-${slug}`} tabIndex={-1} className="project-card">
      <header>
        <p className="eyebrow">{project.category}</p>
        <h3>{project.name}</h3>
        <p className="text-fog">{project.tagline}</p>
      </header>
      <dl className="project-summary">
        <div><dt>Problem</dt><dd>{project.problem}</dd></div>
        <div><dt>What I built</dt><dd>{project.approach}</dd></div>
        <div><dt>Result</dt><dd>{project.result}</dd></div>
      </dl>
      {featured ? <DiaPredictPipeline project={project} /> : (
        <ol className="project-flow" aria-label={`${project.name} architecture`}>
          {project.flow?.map((step) => <li key={step}>{step}</li>)}
        </ol>
      )}
      <a className="project-code" href={project.codeUrl} aria-label={`View ${project.name} code on GitHub`}>
        View code on GitHub <span aria-hidden="true">↗</span>
      </a>
      <details className="case-study" id={`case-${slug}`}>
        <summary>Explore case study</summary>
        <CaseStudyTabs project={project} slug={slug} />
      </details>
    </article>
  );
}

export function FeaturedProject() {
  return (
    <section id="projects" className="featured-work" aria-labelledby="work-heading">
      <h2 id="work-heading">Selected work</h2>
      <ProjectCard project={projects[0]} featured />
    </section>
  );
}

export function MoreProjects() {
  return (
    <div className="more-work" aria-label="More selected work">
      {projects.slice(1).map((project) => <ProjectCard key={project.name} project={project} />)}
    </div>
  );
}
