export interface Project {
    id: number;
    slug: string;
    title: string;
    description: string;
    technologies: string[];
  }
  
  export interface TechnicalChallenge {
    title: string;
    problem: string;
    solution: string;
  }
  
  export interface RepositoryLink {
    label: string;
    url: string;
  }
  
  export interface ArchitectureNode {
    title: string;
    technologies: string[];
  }
  
  export interface ProjectArchitectureData {
    frontend: ArchitectureNode;
    backend: ArchitectureNode;
    services: ArchitectureNode[];
  }
  
  export interface ProjectCaseStudy {
    projectId: number;
    category: string;
    overview: string;
    problem: string;
    targetUsers: string[];
    features: string[];
    architecture: string;
    architectureDiagram?: ProjectArchitectureData;
    challenges: TechnicalChallenge[];
    contributions: string[];
    testingAndSecurity: string[];
    lessonsLearned: string[];
    repositories: RepositoryLink[];
  }