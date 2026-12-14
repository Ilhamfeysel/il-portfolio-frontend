import { motion, useReducedMotion } from "motion/react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import heroPhoto from "../assets/hero-photo.jpg";
import "./Hero.css";

function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="hero" id="home">
      <motion.div
        className="hero-content"
        initial={
          prefersReducedMotion
            ? false
            : { opacity: 0, y: 30 }
        }
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.7,
          ease: "easeOut",
        }}
      >
        <p className="hero-intro">Hi, I'm</p>

        <h1 className="hero-name">
          <span className="hero-first-name">Ilham</span>
          <span className="hero-last-name">Feysel</span>
        </h1>

        <h2>Full-Stack Software Developer</h2>

        <p className="hero-description">
          Driven by curiosity and a passion for problem solving,
          I build meaningful software, explore new technologies
          and turn challenges into opportunities.
        </p>

        <div className="hero-socials">
          <a
            href="https://github.com/Ilhamfeysel"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            title="GitHub"
          >
            <FaGithub size={21} aria-hidden="true" />
          </a>

          <a
            href="https://www.linkedin.com/in/ilhamfeysel/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            title="LinkedIn"
          >
            <FaLinkedinIn size={21} aria-hidden="true" />
          </a>

          <a
            href="mailto:ilhamfeysel@gmail.com"
            aria-label="Send me an email"
            title="Email"
          >
            <HiOutlineMail size={23} aria-hidden="true" />
          </a>
        </div>
      </motion.div>

      <motion.div
        className="hero-image"
        initial={
          prefersReducedMotion
            ? false
            : { opacity: 0, y: 20 }
        }
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.8,
          ease: "easeOut",
        }}
      >
        <img
          src={heroPhoto}
          alt="Portrait of Ilham Feysel"
          className="hero-photo"
          fetchPriority="high"
        />
      </motion.div>
    </section>
  );
}

export default Hero;