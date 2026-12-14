import { motion, useReducedMotion } from "motion/react";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";
import "./Projects.css";

function Projects() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="projects-section" id="projects">
      <div className="section-heading">
        <div>
          <motion.p
            className="section-label"
            initial={
              prefersReducedMotion ? false : { opacity: 0 }
            }
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.3,
            }}
          >
            FEATURED WORK
          </motion.p>

          <motion.h2
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 20 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.5,
            }}
          >
            Featured Projects
          </motion.h2>
        </div>

        <p className="section-description">
          A selection of projects that showcase my experience
          in full-stack development.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}

export default Projects;