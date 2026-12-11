export interface ResearchSource {
    id: string;
    organization: string;
    title: string;
    year?: number;
    url: string;
    note?: string;
  }
  
  export interface ResearchTimelineItem {
    period: string;
    title: string;
    description: string;
    technologies: string[];
    sourceIds: string[];
  }
  
  export interface ResearchChartSeries {
    key: string;
    label: string;
    color: string;
  }
  
  export interface ResearchChartDataPoint {
    label: string;
    values: Record<string, number>;
  }
  
  export interface ResearchChartData {
    id: string;
    title: string;
    subtitle?: string;
    type: "line" | "bar" | "horizontal-bar";
    unit: "%" | "number";
    scale?: "percentage" | "dynamic";
    series: ResearchChartSeries[];
    data: ResearchChartDataPoint[];
    sourceIds: string[];
    note?: string;
  }
  
  export interface ResearchSection {
    id: string;
    number: string;
    title: string;
    subtitle?: string;
    blocks: ResearchContentBlock[];
  }
  
  export type ResearchContentBlock =
    | {
        type: "paragraph";
        text: string;
        sourceIds?: string[];
      }
    | {
        type: "heading";
        text: string;
      }
    | {
        type: "quote";
        text: string;
      }
    | {
        type: "highlight";
        title: string;
        text: string;
        sourceIds?: string[];
      }
    | {
        type: "chart";
        chartId: string;
      }
    | {
        type: "timeline";
      };
  
  export interface DeveloperResearchArticle {
    title: string;
    subtitle: string;
    author: string;
    publishedDate: string;
    sections: ResearchSection[];
    timeline: ResearchTimelineItem[];
    charts: ResearchChartData[];
    sources: ResearchSource[];
  }