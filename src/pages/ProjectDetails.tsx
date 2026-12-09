import { Link, useParams } from "react-router-dom";
import { projects } from "../data/projects";
import { caseStudies } from "../data/caseStudies";
import ProjectVisual from "../components/ProjectVisual";
import "./ProjectDetails.css";
import ProjectArchitecture from "../components/ProjectArchitecture";
import TechnicalDeepDive from "../components/TechnicalDeepDive";
import { technicalDetails } from "../data/technicalDetails";

function ProjectDetails() {
  const { slug } = useParams<{ slug: string }>();

  const project = projects.find(
    (project) => project.slug === slug
  );

  const caseStudy = caseStudies.find(
    (study) => study.projectId === project?.id
  );

  const projectTechnicalDetails = technicalDetails.find(
    (details) => details.projectId === project?.id
  );

  if (!project || !caseStudy) {
    return (
      <section className="case-study-page">
        <h1>
          {project
            ? "Case study coming soon"
            : "Project not found"}
        </h1>

        <Link to="/#projects">
          ← Back to projects
        </Link>
      </section>
    );
  }

  return (
    <article className="case-study-page">
      <Link to="/#projects" className="case-study-back">
        ← Back to projects
      </Link>

      <header className="case-study-header">
        <p className="case-study-category">
          {caseStudy.category}
        </p>

        <h1>{project.title}</h1>

        <p className="case-study-description">
          {project.description}
        </p>

        <div className="case-study-technologies">
          {project.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>

        <div className="case-study-repositories">
          {caseStudy.repositories.map((repository) => (
            <a
              key={repository.url}
              href={repository.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {repository.label} ↗
            </a>
          ))}
        </div>
      </header>

      <div className="case-study-visual">
        <ProjectVisual projectId={project.id} />
      </div>

      
<section className="case-study-section">
  <span className="case-study-number">03</span>

  <h2>Technical Architecture</h2>

  <p>{caseStudy.architecture}</p>

  {caseStudy.architectureDiagram && (
    <ProjectArchitecture
      architecture={caseStudy.architectureDiagram}
    />
  )}

  {projectTechnicalDetails && (
    <TechnicalDeepDive
      key={project.id}
      details={projectTechnicalDetails}
    />
  )}
</section>


      <section className="case-study-section">
        <span className="case-study-number">02</span>
        <h2>Key Features</h2>

        <div className="case-study-features">
          {caseStudy.features.map((feature) => (
            <div
              key={feature}
              className="case-study-feature"
            >
              <span aria-hidden="true">✓</span>
              <p>{feature}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="case-study-section">
  <span className="case-study-number">03</span>

  <h2>Technical Architecture</h2>

  <p>{caseStudy.architecture}</p>

  {caseStudy.architectureDiagram && (
    <ProjectArchitecture
      architecture={caseStudy.architectureDiagram}
    />
  )}
</section>

      <section className="case-study-section">
        <span className="case-study-number">04</span>
        <h2>Technical Challenges & Solutions</h2>

        <div className="case-study-challenges">
          {caseStudy.challenges.map((challenge) => (
            <div
              key={challenge.title}
              className="case-study-challenge"
            >
              <h3>{challenge.title}</h3>

              <h4>Problem</h4>
              <p>{challenge.problem}</p>

              <h4>Solution</h4>
              <p>{challenge.solution}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="case-study-section">
        <span className="case-study-number">05</span>
        <h2>My Contributions</h2>

        <ul>
          {caseStudy.contributions.map((contribution) => (
            <li key={contribution}>{contribution}</li>
          ))}
        </ul>
      </section>

      <section className="case-study-section">
        <span className="case-study-number">06</span>
        <h2>Testing & Security</h2>

        <ul>
          {caseStudy.testingAndSecurity.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="case-study-section">
        <span className="case-study-number">07</span>
        <h2>Lessons Learned</h2>

        <ul>
          {caseStudy.lessonsLearned.map((lesson) => (
            <li key={lesson}>{lesson}</li>
          ))}
        </ul>
      </section>

      <footer className="case-study-footer">
        <Link to="/#projects">
          ← Explore all projects
        </Link>
      </footer>
    </article>
  );
}

export default ProjectDetails;