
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
  
  // High-level architecture
  
  export interface ArchitectureNode {
    title: string;
    technologies: string[];
  }
  
  export interface ProjectArchitectureData {
    frontend: ArchitectureNode;
    backend: ArchitectureNode;
    services: ArchitectureNode[];
  }
  
  // Detailed architecture
  
  export type ArchitectureLayer =
    | "frontend"
    | "controller"
    | "service"
    | "storage"
    | "dto"
    | "security"
    | "exception"
    | "external"
    | "configuration";
  
  export interface TechnicalComponent {
    id: string;
    name: string;
    layer: ArchitectureLayer;
    responsibility: string;
    reasoning: string;
    technologies: string[];
  }
  
  export interface ComponentConnection {
    from: string;
    to: string;
    description: string;
  }
  
  // Application workflows
  
  export interface WorkflowStep {
    id: string;
    title: string;
    componentIds: string[];
    description: string;
  }
  
  export interface ApplicationWorkflow {
    id: string;
    title: string;
    description: string;
    steps: WorkflowStep[];
  }
  
  // Engineering decisions
  
  export interface EngineeringDecision {
    title: string;
    context: string;
    decision: string;
    reasoning: string;
    benefits: string[];
    tradeOffs: string[];
    alternative?: string;
  }
  
  export interface FutureImprovement {
    title: string;
    limitation: string;
    proposedSolution: string;
  }
  
  // Feature-level technical documentation
  
  export interface TechnicalFeature {
    id: string;
    title: string;
    description: string;
    components: TechnicalComponent[];
    connections: ComponentConnection[];
    workflows: ApplicationWorkflow[];
    decisions: EngineeringDecision[];
    improvements: FutureImprovement[];
  }
  
  export interface ProjectTechnicalDetails {
    projectId: number;
    introduction: string;
    features: TechnicalFeature[];
  }
  
  // Project case study
  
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
  