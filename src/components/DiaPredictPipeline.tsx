import type { Project } from "@/data/projects";

export default function DiaPredictPipeline({ project }: { project: Project }) {
  if (!project.pipeline?.length) return null;

  return (
    <div className="pipeline">
      <h4>How the model works</h4>
      <ol>
        {project.pipeline.map(({ step, detail }) => (
          <li key={step}>
            <details name="diapredict-pipeline">
              <summary>{step}</summary>
              <p>{detail}</p>
            </details>
          </li>
        ))}
      </ol>
    </div>
  );
}
