import { motion } from "motion/react";
import { Link } from "react-router-dom";
import ProjectVisual from "./ProjectVisual";
import type { Project } from "../types/project";

type ProjectCardProps = {
  project: Project;
  index: number;
};

function ProjectCard({ project, index }: ProjectCardProps) {
  const { id, slug, title, description, technologies } = project;

  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.6,
        delay: index * 0.12,
        ease: "easeOut",
      }}
      whileHover={{ y: -6 }}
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
        >
          View case study <span>→</span>
        </Link>
      </div>
    </motion.article>
  );
}

export default ProjectCard;