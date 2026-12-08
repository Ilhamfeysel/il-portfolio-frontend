import type { ProjectCaseStudy } from "../types/project";

export const caseStudies: ProjectCaseStudy[] = [
  {
    projectId: 4,

    category: "Personal Project · Full-Stack Development · AI",

    overview:
      "An interactive developer portfolio designed to showcase my software development experience, technical skills and professional journey. The application combines a responsive frontend with a Java backend and an AI-powered assistant.",

    problem:
      "Traditional developer portfolios often present static information and require recruiters to search through multiple sections to understand a candidate's experience. I wanted to create a more interactive experience where visitors could explore my projects, ask questions and access my CV directly.",

    targetUsers: [
      "Recruiters and hiring managers",
      "Potential employers",
      "Software developers",
      "Potential clients and collaborators",
    ],

    features: [
      "Responsive and animated user interface",
      "AI-powered assistant using Gemini AI",
      "Context-aware conversation management",
      "Interactive project presentations",
      "CV request form with input validation",
      "Token-based CV downloads",
      "Automated email notifications",
      "Backend request rate limiting",
    ],

    architecture:
      "The application follows a client-server architecture. The frontend is built with React, TypeScript and Vite, while the backend uses Java and Spring Boot. Communication takes place through REST APIs. The backend manages AI conversations, integrates with Gemini AI, validates CV requests, sends email notifications and controls access to CV downloads.",
      architectureDiagram: {
        frontend: {
          title: "Frontend",
          technologies: ["React", "TypeScript", "Vite"],
        },
      
        backend: {
          title: "Backend",
          technologies: ["Java", "Spring Boot"],
        },
      
        services: [
          {
            title: "Gemini AI",
            technologies: ["AI Integration"],
          },
          {
            title: "Gmail SMTP",
            technologies: ["Email Notifications"],
          },
          {
            title: "CV Service",
            technologies: ["Tokens", "PDF Storage"],
          },
        ],
      },

    challenges: [
      {
        title: "AI conversation management",
        problem:
          "Sending each question independently would prevent the assistant from understanding previous messages and follow-up questions.",
        solution:
          "Implemented server-side conversation management using unique conversation identifiers and a limited message history to maintain context while controlling resource usage.",
      },
      {
        title: "Controlled CV downloads",
        problem:
          "The application needed to provide immediate CV downloads while recording visitor requests and preventing unrestricted access through a permanent download URL.",
        solution:
          "Implemented short-lived, single-use download tokens generated after successful CV request processing.",
      },
      {
        title: "Protecting backend credentials",
        problem:
          "The application requires sensitive API keys and email credentials that must not be exposed in frontend code or committed to GitHub.",
        solution:
          "Configured sensitive credentials through backend environment variables and kept private CV files outside version control.",
      },
      {
        title: "Preventing excessive API requests",
        problem:
          "Public endpoints can receive repeated requests that increase AI usage costs or generate excessive email notifications.",
        solution:
          "Implemented separate backend rate-limiting mechanisms for AI conversations and CV requests.",
      },
      {
        title: "Cross-platform development",
        problem:
          "Migrating the development environment from an Intel Mac to Apple Silicon caused frontend dependency installation failures.",
        solution:
          "Removed the explicitly declared Intel-specific dependency and updated the npm lock file to restore cross-platform compatibility.",
      },
    ],

    contributions: [
      "Designed and implemented the portfolio frontend.",
      "Developed the Java Spring Boot REST API.",
      "Integrated Gemini AI with backend conversation management.",
      "Implemented CV request processing and token-based downloads.",
      "Integrated Gmail SMTP for automated notifications.",
      "Implemented request validation and exception handling.",
      "Developed automated backend tests.",
      "Managed version control and feature development using GitHub.",
    ],

    testingAndSecurity: [
      "JUnit and MockMvc automated backend testing",
      "40 automated backend tests passed during development",
      "Server-side request validation",
      "Environment-based credential management",
      "Configurable CORS restrictions",
      "Single-use CV download tokens",
      "Request rate limiting",
      "Manual frontend and backend integration testing",
    ],

    lessonsLearned: [
      "Separating frontend and backend responsibilities improves maintainability.",
      "AI integration requires careful conversation and resource management.",
      "Sensitive credentials should remain on the server.",
      "Automated testing helps identify regressions during development.",
      "Production configuration should be considered early in development.",
      "Platform-specific dependencies can reduce application portability.",
    ],

    repositories: [
      {
        label: "Frontend Repository",
        url: "https://github.com/Ilhamfeysel/il-portfolio-frontend",
      },
      {
        label: "Backend Repository",
        url: "https://github.com/Ilhamfeysel/il-portfolio-backend",
      },
    ],
  },
];