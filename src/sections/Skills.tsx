import { useState } from "react";
import type { CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";

import {
  FaJava,
  FaReact,
  FaDocker,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import {
  SiSpringboot,
  SiTypescript,
  SiJavascript,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiPostman,
} from "react-icons/si";

import "./Skills.css";

const skills = [
  { name: "Java", icon: FaJava },
  { name: "Spring Boot", icon: SiSpringboot },
  { name: "React", icon: FaReact },
  { name: "TypeScript", icon: SiTypescript },
  { name: "JavaScript", icon: SiJavascript },
  { name: "MongoDB", icon: SiMongodb },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "MySQL", icon: SiMysql },
  { name: "Docker", icon: FaDocker },
  { name: "Git", icon: FaGitAlt },
  { name: "GitHub", icon: FaGithub },
  { name: "Postman", icon: SiPostman },
];

function Skills() {
  const prefersReducedMotion = useReducedMotion();
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section className="skills-section" id="skills">
      <motion.div
        className="skills-heading"
        initial={
          prefersReducedMotion
            ? false
            : { opacity: 0, y: 25 }
        }
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.6,
        }}
      >
        <p className="section-label">TECH STACK</p>

        <h2>Skills & Technologies</h2>

        <p>
          Technologies and tools I use to build modern full-stack
          applications.
        </p>
      </motion.div>

      <motion.div
        className={`skills-orbit${isPaused ? " orbit-paused" : ""}`}
        initial={
          prefersReducedMotion
            ? false
            : { opacity: 0, scale: 0.9 }
        }
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.7,
        }}
      >
        <div
          className="orbit-circle orbit-circle-one"
          aria-hidden="true"
        />

        <div
          className="orbit-circle orbit-circle-two"
          aria-hidden="true"
        />

        <div className="orbit-center" aria-hidden="true">
          <span>FULL</span>
          <strong>STACK</strong>
        </div>

        <div
          className="orbit-track"
          role="list"
          aria-label="Technologies and tools"
        >
          {skills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <div
                className="orbit-position"
                key={skill.name}
                role="listitem"
                style={{
                  "--index": index,
                  "--total": skills.length,
                } as CSSProperties}
              >
                <div className="orbit-skill">
                  <Icon aria-hidden="true" />
                  <span>{skill.name}</span>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>

      {!prefersReducedMotion && (
        <button
          type="button"
          className="orbit-toggle"
          onClick={() => setIsPaused((previous) => !previous)}
        >
          {isPaused ? "Resume animation" : "Pause animation"}
        </button>
      )}
    </section>
  );
}

export default Skills;