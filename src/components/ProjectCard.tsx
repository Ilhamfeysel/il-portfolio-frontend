import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";
import ProjectVisual from "./ProjectVisual";
import type { Project } from "../types/project";

type ProjectCardProps = {
  project: Project;
  index: number;
};

function ProjectCard({ project, index }: ProjectCardProps) {
  const { id, slug, title, description, technologies } = project;
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      className="project-card"
      initial={
        prefersReducedMotion
          ? false
          : { opacity: 0, y: 40 }
      }
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.6,
        delay: prefersReducedMotion ? 0 : index * 0.12,
        ease: "easeOut",
      }}
      whileHover={
        prefersReducedMotion ? undefined : { y: -6 }
      }
    >
      <div className="project-image">
        <ProjectVisual projectId={id} />
      </div>

      <div className="project-content">
        <h3>{title}</h3>

        <p>{description}</p>

        <div className="project-technologies">
          {technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>

        <Link
          to={`/projects/${slug}`}
          className="project-link"
          aria-label={`View case study: ${title}`}
        >
          View case study
          <span aria-hidden="true"> →</span>
        </Link>
      </div>
    </motion.article>
  );
}

export default ProjectCard;