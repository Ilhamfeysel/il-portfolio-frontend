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
      "Track job applications, organize opportunities and manage the job-search process.",
    technologies: [
      "Java",
      "Spring Boot",
      "React",
      "MongoDB",
    ],
  },
  {
    id: 2,
    slug: "healthcare-appointment-system",
    title: "Healthcare Appointment System",
    description:
      "A full-stack system for managing appointments, patients and healthcare workflows.",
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
      "A full-stack learning platform I contributed to during my internship.",
    technologies: [
      "Next.js",
      "Node.js",
      "MongoDB",
      "Docker",
    ],
  },
];