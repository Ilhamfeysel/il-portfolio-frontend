import type { ProjectCaseStudy } from "../types/project";

export const caseStudies: ProjectCaseStudy[] = [
  // ==========================================
  // AI-POWERED DEVELOPER PORTFOLIO
  // ==========================================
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

  // ==========================================
  // JOB APPLICATION TRACKER
  // ==========================================
  {
    projectId: 1,

    category: "Personal Project · Full-Stack Development",

    overview:
      "A full-stack application designed to help job seekers organize applications, monitor recruitment progress and manage supporting documents in one centralized workspace.",

    problem:
      "Managing multiple job applications across different recruitment platforms can make it difficult to keep track of application statuses, interviews, company information and submitted documents. I wanted to build a centralized solution that makes the job-search process more organized and manageable.",

    targetUsers: [
      "Active job seekers",
      "Recent graduates",
      "Professionals exploring new career opportunities",
    ],

    features: [
      "User registration and JWT-based authentication",
      "Personalized dashboard with application statistics",
      "Interactive Kanban board with drag-and-drop functionality",
      "Six application statuses for tracking recruitment progress",
      "Create, view, update and delete job applications",
      "Upload, download and delete application documents",
      "Search applications by company name or job title",
      "Filter applications by recruitment status",
      "Sort applications by date or company name",
      "Application notes and success notifications",
    ],

    architecture:
      "The application follows a client-server architecture with a React frontend and a Java Spring Boot backend. The frontend communicates with REST endpoints through Axios, using JWT bearer tokens for authenticated requests. The backend separates HTTP request handling, business logic and data access into controller, service and repository layers. MongoDB stores user accounts, job applications and document metadata, while a dedicated file-storage service manages uploaded documents on the local filesystem.",

    architectureDiagram: {
      frontend: {
        title: "React Frontend",
        technologies: [
          "React",
          "JavaScript",
          "Vite",
          "Axios",
          "React Router",
        ],
      },

      backend: {
        title: "Spring Boot Backend",
        technologies: [
          "Java 17",
          "Spring Boot",
          "Spring Security",
          "JWT",
        ],
      },

      services: [
        {
          title: "MongoDB",
          technologies: [
            "Users",
            "Job Applications",
            "Document Metadata",
          ],
        },
        {
          title: "File Storage",
          technologies: [
            "Local Filesystem",
            "PDF",
            "DOC",
            "DOCX",
          ],
        },
      ],
    },

    challenges: [
      {
        title: "Synchronizing Kanban interactions with backend data",
        problem:
          "Moving a job application between Kanban columns must update its recruitment status in the database, rather than only changing its visual position.",
        solution:
          "Integrated Hello Pangea DnD with the application update API. When a card moves between columns, the dashboard sends the new status to the backend and updates React state using the returned application data after a successful response.",
      },
      {
        title: "Managing user-specific application data",
        problem:
          "Authentication alone does not prevent an authenticated user from accessing or modifying another user's job applications.",
        solution:
          "Implemented user-specific repository queries and service-layer ownership checks for individual application retrieval, updates and deletion. The backend obtains the user's identity from request attributes established by the JWT authentication filter.",
      },
      {
        title: "Separating document storage from database records",
        problem:
          "Supporting documents require both physical file storage and structured metadata connecting them to individual job applications.",
        solution:
          "Created separate document-management and file-storage services. Uploaded files receive UUID-prefixed filenames and are stored on the local filesystem, while MongoDB stores their metadata. The implementation also checks declared file types and rejects empty uploads.",
      },
      {
        title: "Implementing account authentication",
        problem:
          "The application requires individual user accounts and protected API endpoints without storing plaintext passwords.",
        solution:
          "Implemented registration and login using BCrypt password hashing and JWT generation. Spring Security and a custom authentication filter establish the authenticated user's identity for protected backend requests.",
      },
      {
        title: "Combining search, filtering and sorting",
        problem:
          "As the number of job applications increases, users need efficient ways to find and organize records without modifying the original application collection.",
        solution:
          "Implemented client-side search using normalized company names and job titles, status-based filtering and sorting on a copied array. The dashboard derives the displayed applications from the original React state.",
      },
    ],

    contributions: [
      "Designed and developed the full-stack Job Application Tracker.",
      "Implemented REST APIs using a layered Spring Boot architecture.",
      "Developed user registration, login and JWT-based authentication.",
      "Implemented user-specific application management using MongoDB.",
      "Built an interactive React Kanban board with drag-and-drop status updates.",
      "Developed document upload, download and deletion functionality.",
      "Implemented dashboard statistics, search, filtering and sorting.",
      "Developed automated backend tests using JUnit, Mockito and MockMvc.",
      "Configured continuous integration using GitHub Actions.",
    ],

    testingAndSecurity: [
      "25 automated test methods across four backend test classes",
      "JUnit and Mockito service-layer unit testing",
      "MockMvc controller testing for CRUD endpoints",
      "Tests for application ownership and unauthorized record access at the service layer",
      "Required-field validation and missing-record response testing",
      "Document-management tests using mocked storage and repository dependencies",
      "BCrypt password hashing and JWT-based authentication",
      "Spring Security endpoint protection",
      "User-specific application queries and document-level ownership checks",
      "Declared MIME-type restrictions and empty-file validation",
      "Environment-based CI secrets for database and JWT configuration",
      "GitHub Actions workflow for automated Maven builds and tests",
    ],

    lessonsLearned: [
      "Authentication establishes identity, while authorization determines which resources a user may access.",
      "Separating controllers, services and repositories improves maintainability and testability.",
      "Interactive frontend state must remain consistent with persisted backend data.",
      "Managing files separately from database records introduces additional data-consistency responsibilities.",
      "File uploads require careful validation and resource-level authorization.",
      "Automated tests should cover both successful operations and failure scenarios.",
      "Controller tests and security integration tests serve different purposes.",
      "Local file storage simplifies development but requires persistent storage or an alternative storage strategy in production.",
    ],

    repositories: [
      {
        label: "Frontend Repository",
        url: "https://github.com/Ilhamfeysel/job-application-tracker-Frontend",
      },
      {
        label: "Backend Repository",
        url: "https://github.com/Ilhamfeysel/job-application-tracker-Backend-",
      },
    ],
  },

    // ==========================================
  // HEALTHCARE APPOINTMENT SYSTEM
  // ==========================================
  {
    projectId: 2,

    category: "Collaborative Project · Full-Stack Development",

    overview:
      "A healthcare appointment application designed to help users manage appointments and access caregiver availability.",

    problem:
      "Users need an organized way to access available appointment times and view their healthcare appointments.",

    targetUsers: [
      "Patients",
      "Caregivers",
    ],

    features: [
      "User registration and profile information",
      "Caregiver availability management",
      "Appointment time-slot management",
      "User dashboard",
      "Appointment overview",
    ],

    architecture:
      "The application uses a React frontend and a Java Spring Boot backend connected through REST APIs. MongoDB manages application data, including user information and appointment availability.",

    architectureDiagram: {
      frontend: {
        title: "React Frontend",
        technologies: ["React", "JavaScript"],
      },

      backend: {
        title: "Spring Boot Backend",
        technologies: ["Java", "Spring Boot", "REST API"],
      },

      services: [
        {
          title: "MongoDB",
          technologies: ["Users", "Appointment Availability"],
        },
      ],
    },

    challenges: [
      {
        title: "Caregiver-specific appointment availability",
        problem:
          "Available appointment times need to be associated with individual caregivers.",
        solution:
          "Contributed to REST API operations for managing available time slots and retrieving availability by caregiver ID.",
      },
    ],

    contributions: [
      "Extended user registration to accept and store last name, email address, city and street address.",
      "Contributed to REST API operations for creating, retrieving, updating and deleting available appointment times.",
      "Worked on linking available time slots to caregivers.",
      "Contributed to the user dashboard and appointment page.",
      "Worked on the interface for viewing user appointments.",
    ],

    testingAndSecurity: [],

    lessonsLearned: [
      "Understanding relationships between application data models.",
      "Developing REST APIs for specific business requirements.",
      "Connecting frontend interfaces with backend functionality.",
      "Collaborating on a shared full-stack application.",
    ],

    repositories: [],
  },

  // ==========================================
  // KLARR 2.0
  // ==========================================
  {
    projectId: 3,

    category: "Internship Project · Full-Stack Development",

    overview:
      "A digital learning platform that enables administrators to manage educational content and students to access courses, monitor progress and organize personal study tasks.",

    problem:
      "Educational platforms need to support both course administration and student learning activities within a centralized system.",

    targetUsers: [
      "Administrators",
      "Teachers",
      "Students",
    ],

    features: [
      "User account creation and email activation",
      "Course creation, publication and management",
      "Course sections and individual learning steps",
      "Course assignments to students and classes",
      "Quiz creation and management",
      "Student class and membership management",
      "Assigned courses and learning progress",
      "Quiz history, scores and completion dates",
      "Personal study task management",
      "Task filtering and profile management",
    ],

    architecture:
      "The platform uses Next.js for the frontend, Node.js and Express for backend functionality, and MongoDB for data management. Docker supports the development environment. The application provides separate functionality for administrators and students.",

    architectureDiagram: {
      frontend: {
        title: "Next.js Frontend",
        technologies: [
          "Next.js",
          "Administrator Interface",
          "Student Interface",
        ],
      },

      backend: {
        title: "Node.js Backend",
        technologies: [
          "Node.js",
          "Express",
          "REST API",
        ],
      },

      services: [
        {
          title: "MongoDB",
          technologies: [
            "Users",
            "Courses",
            "Quizzes",
            "Classes",
          ],
        },
      ],
    },

    challenges: [
      {
        title: "Working with interconnected learning features",
        problem:
          "Courses, quizzes, students and classes are interconnected features within an existing learning platform.",
        solution:
          "Contributed to course and quiz functionality, student class management and related backend operations within the existing application architecture.",
      },
    ],

    contributions: [
      "Contributed to quiz functionality from planning to implementation.",
      "Worked on course-management logic.",
      "Contributed to student class management and CRUD operations.",
      "Worked on temporary user accounts and email activation flows.",
      "Investigated and troubleshot socket-related issues.",
      "Participated in technical research and API testing.",
    ],

    testingAndSecurity: [
      "Participated in REST API testing using Postman.",
      "Investigated application errors and integration issues.",
    ],

    lessonsLearned: [
      "Working within an existing full-stack codebase.",
      "Understanding interconnected application features.",
      "Collaborating with other developers.",
      "Translating functional requirements into technical solutions.",
      "Troubleshooting frontend and backend integration issues.",
    ],

    repositories: [],
  },
];
