import type { Project } from "../types/project";

export const projects: Project[] = [
  {
    id: 4,
    slug: "ai-portfolio",
    title: "AI-Powered Developer Portfolio",
    description:
      "An interactive full-stack portfolio featuring an AI-powered assistant, conversation management, token-based CV downloads and automated email notifications.",
    technologies: [
      "React",
      "TypeScript",
      "Java",
      "Spring Boot",
      "Gemini AI",
    ],
  },
  {
    id: 1,
    slug: "job-application-tracker",
    title: "Job Application Tracker",
    description:
      "A full-stack application for organizing job applications, tracking recruitment progress through an interactive Kanban board and managing supporting documents, with JWT-based authentication and user-specific data access.",
    technologies: [
      "Java",
      "Spring Boot",
      "React",
      "JavaScript",
      "MongoDB",
      "Spring Security",
      "JWT",
    ],
  },
  {
    id: 2,
    slug: "healthcare-appointment-system",
    title: "Healthcare Appointment System",
    description:
      "A collaborative healthcare appointment application featuring caregiver availability management, user registration and appointment interfaces, built with Java, Spring Boot, React and MongoDB.",
    technologies: [
      "Java",
      "Spring Boot",
      "React",
      "MongoDB",
    ],
  },
  {
    id: 3,
    slug: "klarr",
    title: "Klarr 2.0",
    description:
      "A full-stack learning platform I contributed to during my internship, featuring course management, quizzes, student classes and personalized learning activities.",
    technologies: [
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Docker",
    ],
  },
];