import type { DeveloperResearchArticle } from "../types/research";

export const developerResearch: DeveloperResearchArticle = {
  "title": "Software Development: Then, Now & What's Next",
  "subtitle": "Exploring the evolution of technology, the Swedish job market and my journey as a software developer.",
  "author": "Ilham Feysel",
  "publishedDate": "2026-12-10",
  "sections": [
    {
      "id": "where-my-journey-began",
      "number": "01",
      "title": "Where my journey began",
      "blocks": [
        {
          "type": "paragraph",
          "text": "My interest in software development began during the COVID-19 pandemic. I was drawn to problem-solving, the possibility of creating something from an idea and the flexibility of a digital profession."
        },
        {
          "type": "paragraph",
          "text": "In August 2023 I began studying Java software development in Gothenburg. By the time I graduated in May 2025 I was questioning whether the industry I had imagined was the one I was entering."
        },
        {
          "type": "paragraph",
          "text": "How has software development evolved and what do changing technology trends and labour market conditions mean for someone entering the industry today?"
        },
        {
          "type": "paragraph",
          "text": "To explore this question I combine developer surveys, Swedish graduate employment statistics, historical job advertisements and research on AI-assisted development. These sources describe different populations and periods, so their results cannot always be compared directly."
        }
      ]
    },
    {
      "id": "history-of-software-development",
      "number": "02",
      "title": "How software development has evolved",
      "blocks": [
        {
          "type": "paragraph",
          "text": "Software development has evolved alongside the problems businesses and society need to solve. New technologies often complement rather than replace older ones.",
          "sourceIds": [
            "computer-history"
          ]
        },
        {
          "type": "timeline"
        },
        {
          "type": "paragraph",
          "text": "SQL is a good example. Its origins date back to the 1970s and it remains widely used among survey respondents today.",
          "sourceIds": [
            "ibm-database",
            "stackoverflow-timeseries"
          ]
        },
        {
          "type": "chart",
          "chartId": "language-popularity"
        },
        {
          "type": "paragraph",
          "text": "Between 2017 and 2026 reported Python usage increased from 31.7% to 58%, while TypeScript rose from 9.4% to 43.8%. Java usage declined from its 2018 level of 45.3% to 27.6% in 2026. These are shares of survey respondents, not counts of developers worldwide.",
          "sourceIds": [
            "stackoverflow-timeseries"
          ]
        },
        {
          "type": "paragraph",
          "text": "Different languages serve different purposes. Java and C# support backend and enterprise applications, JavaScript and TypeScript are used in web development, and Python has applications in automation and machine learning. SQL remains important for working with relational data.",
          "sourceIds": [
            "oracle-java",
            "microsoft-dotnet",
            "mdn-javascript",
            "nodejs",
            "typescript",
            "python-applications",
            "ibm-database"
          ]
        }
      ]
    },
    {
      "id": "swedish-job-market",
      "number": "03",
      "title": "The changing Swedish job market",
      "blocks": [
        {
          "type": "paragraph",
          "text": "Before I began my education, recruitment activity had grown considerably. Arbetsförmedlingen recorded 16,840 software and system developer advertisements in Platsbanken in 2016 and 29,280 in 2021, an increase of approximately 74%. These historical figures do not establish current hiring levels.",
          "sourceIds": [
            "arbetsformedlingen-2023"
          ]
        },
        {
          "type": "chart",
          "chartId": "yh-employment"
        },
        {
          "type": "paragraph",
          "text": "In the 2025 follow-up of 2024 graduates, 69% of Data/IT graduates were employed compared with 81% across all YH programmes. Nearly one-third of employed Data/IT graduates had jobs unrelated to their education. The survey response rate was 42%.",
          "sourceIds": [
            "myh-employment-2025"
          ]
        },
        {
          "type": "heading",
          "text": "Which technologies have employers requested?"
        },
        {
          "type": "chart",
          "chartId": "sweden-technology-demand"
        },
        {
          "type": "chart",
          "chartId": "gothenburg-technology-demand"
        },
        {
          "type": "paragraph",
          "text": "Java is prominent in both historical advertisement datasets despite its declining share in the international developer survey. This is not a contradiction: reported usage and employer requirements measure different things. Established enterprise applications can continue to require development and maintenance even as newer technologies gain users.",
          "sourceIds": [
            "stackoverflow-timeseries",
            "jobbtrender-sweden",
            "jobbtrender-gothenburg",
            "oracle-java"
          ]
        },
        {
          "type": "paragraph",
          "text": "Gothenburg also shows demand for C++, automotive knowledge and embedded systems. Both advertisement datasets are cumulative snapshots rather than current vacancy counts, and their occupational groupings differ. They offer useful context but cannot establish which skills are most requested today.",
          "sourceIds": [
            "jobbtrender-sweden",
            "jobbtrender-gothenburg"
          ]
        }
      ]
    },
    {
      "id": "junior-developer-reality",
      "number": "04",
      "title": "The reality of being a junior developer",
      "blocks": [
        {
          "type": "paragraph",
          "text": "MYH reports that employers have become more selective, recruiting fewer junior developers and prioritizing experience and specialist skills. A weaker economy and changing skill requirements may both contribute, but the available evidence does not isolate the effect of AI.",
          "sourceIds": [
            "myh-employment-2025"
          ]
        },
        {
          "type": "paragraph",
          "text": "This helps explain why historical demand for software developers can coexist with difficulties entering the profession. An employer looking for an experienced engineer is not necessarily offering an opportunity to a graduate."
        },
        {
          "type": "paragraph",
          "text": "Education provides a foundation, but professional development also requires experience with real requirements, existing codebases and technical trade-offs. Independent projects can help build these skills, although they cannot fully replace workplace experience and mentorship."
        },
        {
          "type": "quote",
          "text": "The industry cannot develop its next generation of experienced developers without giving beginners opportunities to become experienced."
        }
      ]
    },
    {
      "id": "ai-and-the-future",
      "number": "05",
      "title": "AI and the future of software development",
      "blocks": [
        {
          "type": "paragraph",
          "text": "AI can assist with code generation, debugging and documentation. But generating code and engineering reliable software are not the same thing.",
          "sourceIds": [
            "dora-2025"
          ]
        },
        {
          "type": "chart",
          "chartId": "ai-productivity"
        },
        {
          "type": "paragraph",
          "text": "In a 2025 experiment involving 16 experienced developers and 246 tasks, METR found that AI-assisted work took 19% longer despite participants expecting to work faster. This result concerns familiar repositories and tools available in early 2025, not all developers or AI tools.",
          "sourceIds": [
            "metr-2025"
          ]
        },
        {
          "type": "paragraph",
          "text": "In February 2026 METR reported indications of greater speed gains with newer tools, while explaining that selection effects made the size of the benefit uncertain.",
          "sourceIds": [
            "metr-2026"
          ]
        },
        {
          "type": "paragraph",
          "text": "DORA describes AI as amplifying existing organizational strengths and weaknesses. For me this reinforces the importance of understanding requirements, testing and security rather than accepting generated code without review.",
          "sourceIds": [
            "dora-2025"
          ]
        },
        {
          "type": "paragraph",
          "text": "The World Economic Forum identifies software and application developers among occupations expected to grow rapidly through 2030. These global employer expectations do not guarantee entry-level opportunities in Sweden.",
          "sourceIds": [
            "wef-2025"
          ]
        },
        {
          "type": "paragraph",
          "text": "If AI takes over some tasks traditionally assigned to beginners, how will the next generation gain practical experience? This remains an open question rather than evidence that junior developers will disappear."
        }
      ]
    },
    {
      "id": "my-journey-forward",
      "number": "06",
      "title": "My journey forward",
      "blocks": [
        {
          "type": "paragraph",
          "text": "This research has changed how I think about becoming a developer. Rather than choosing technologies solely because they are popular, I want to understand the problems they solve and the skills employers need."
        },
        {
          "type": "paragraph",
          "text": "I apply these lessons in my Job Application Tracker by working with Spring Boot, authentication and testing. My AI-powered portfolio assistant gives me an opportunity to explore AI integration while considering reliability and security."
        },
        {
          "type": "paragraph",
          "text": "My next steps are to deepen my understanding of backend architecture, strengthen automated testing and learn to evaluate AI-generated solutions critically. I also want to follow recent Swedish job advertisements rather than rely only on historical demand."
        },
        {
          "type": "paragraph",
          "text": "I cannot control the direction of the job market, but I can influence how I prepare for it. My ambition is to become a developer who understands problems and makes thoughtful technical decisions."
        },
        {
          "type": "quote",
          "text": "My developer journey is still being written."
        }
      ]
    }
  ],
  "timeline": [
    {
      "period": "1950s–1960s",
      "title": "Business computing",
      "description": "Businesses began using computers to automate administrative work and financial transactions. COBOL was developed specifically for business applications.",
      "technologies": [
        "COBOL",
        "FORTRAN",
        "Mainframes"
      ],
      "sourceIds": [
        "computer-history"
      ]
    },
    {
      "period": "1970s",
      "title": "The data revolution",
      "description": "In 1970 IBM researcher Edgar F. Codd introduced the relational database model. SQL followed in the 1970s and provided a way to work with structured information.",
      "technologies": [
        "SQL",
        "Relational databases",
        "C"
      ],
      "sourceIds": [
        "computer-history",
        "ibm-database"
      ]
    },
    {
      "period": "1980s",
      "title": "Personal computers",
      "description": "Personal computers opened up opportunities to develop desktop applications and operating systems. Software became increasingly accessible to everyday users.",
      "technologies": [
        "C",
        "C++",
        "BASIC"
      ],
      "sourceIds": [
        "computer-history"
      ]
    },
    {
      "period": "1990s",
      "title": "The internet era",
      "description": "The growth of the internet introduced new possibilities for websites and online services. Applications could communicate across networks and reach users in different locations.",
      "technologies": [
        "Java",
        "JavaScript",
        "PHP",
        "Python"
      ],
      "sourceIds": [
        "computer-history"
      ]
    },
    {
      "period": "2000s",
      "title": "Enterprise systems",
      "description": "Enterprise applications and e-commerce platforms expanded the ways businesses used software. Web services became an important part of digital business operations.",
      "technologies": [
        "Java",
        "C#",
        ".NET",
        "SQL"
      ],
      "sourceIds": [
        "computer-history",
        "oracle-java",
        "microsoft-dotnet"
      ]
    },
    {
      "period": "2010s",
      "title": "Cloud and mobile development",
      "description": "Smartphones and cloud computing introduced new approaches to building and delivering software. Interactive web applications also became an important part of modern development.",
      "technologies": [
        "React",
        "Node.js",
        "Python",
        "TypeScript",
        "Docker"
      ],
      "sourceIds": [
        "computer-history"
      ]
    },
    {
      "period": "2020s",
      "title": "Artificial intelligence",
      "description": "Generative AI introduces new ways to interact with software and generate code. Developers can use AI to assist with technical tasks throughout the development process.",
      "technologies": [
        "Python",
        "AI APIs",
        "Large language models",
        "Cloud services"
      ],
      "sourceIds": [
        "dora-2025"
      ]
    }
  ],
  "charts": [
    {
      "id": "language-popularity",
      "title": "Reported programming language usage",
      "subtitle": "Stack Overflow Developer Survey. All respondents, 2017–2026.",
      "type": "line",
      "unit": "%",
      "scale": "percentage",
      "series": [
        {
          "key": "javascript",
          "label": "JavaScript",
          "color": "#d4a72c"
        },
        {
          "key": "python",
          "label": "Python",
          "color": "#4385b5"
        },
        {
          "key": "java",
          "label": "Java",
          "color": "#c16b42"
        },
        {
          "key": "csharp",
          "label": "C#",
          "color": "#8764b8"
        },
        {
          "key": "typescript",
          "label": "TypeScript",
          "color": "#3178c6"
        },
        {
          "key": "sql",
          "label": "SQL",
          "color": "#438568"
        }
      ],
      "data": [
        {
          "label": "2017",
          "values": {
            "javascript": 61.9,
            "python": 31.7,
            "java": 39.3,
            "csharp": 33.8,
            "typescript": 9.4,
            "sql": 50.8
          }
        },
        {
          "label": "2018",
          "values": {
            "javascript": 69.8,
            "python": 38.8,
            "java": 45.3,
            "csharp": 34.4,
            "typescript": 17.4,
            "sql": 57
          }
        },
        {
          "label": "2019",
          "values": {
            "javascript": 67.8,
            "python": 41.7,
            "java": 41.1,
            "csharp": 31,
            "typescript": 21.2,
            "sql": 54.4
          }
        },
        {
          "label": "2020",
          "values": {
            "javascript": 67.7,
            "python": 44.1,
            "java": 40.2,
            "csharp": 31.4,
            "typescript": 25.4,
            "sql": 54.7
          }
        },
        {
          "label": "2021",
          "values": {
            "javascript": 65,
            "python": 48.2,
            "java": 35.4,
            "csharp": 27.9,
            "typescript": 30.2,
            "sql": 47.1
          }
        },
        {
          "label": "2022",
          "values": {
            "javascript": 65.4,
            "python": 48.1,
            "java": 33.3,
            "csharp": 28,
            "typescript": 34.8,
            "sql": 49.4
          }
        },
        {
          "label": "2023",
          "values": {
            "javascript": 63.6,
            "python": 49.3,
            "java": 30.6,
            "csharp": 27.6,
            "typescript": 38.9,
            "sql": 48.7
          }
        },
        {
          "label": "2024",
          "values": {
            "javascript": 62.3,
            "python": 51,
            "java": 30.3,
            "csharp": 27.1,
            "typescript": 38.5,
            "sql": 51
          }
        },
        {
          "label": "2025",
          "values": {
            "javascript": 66,
            "python": 57.9,
            "java": 29.4,
            "csharp": 27.8,
            "typescript": 43.6,
            "sql": 58.6
          }
        },
        {
          "label": "2026",
          "values": {
            "javascript": 62,
            "python": 58,
            "java": 27.6,
            "csharp": 27.1,
            "typescript": 43.8,
            "sql": 58.4
          }
        }
      ],
      "sourceIds": [
        "stackoverflow-timeseries"
      ],
      "note": "Selected languages, all respondents answering the question. Multiple selections allowed. Survey samples and questions vary by year. Reported usage is not employment demand."
    },
    {
      "id": "yh-employment",
      "title": "Employment after Swedish YH education",
      "subtitle": "2025 follow-up of 2024 graduates",
      "type": "horizontal-bar",
      "unit": "%",
      "scale": "percentage",
      "series": [
        {
          "key": "employment",
          "label": "In employment",
          "color": "#a7435b"
        }
      ],
      "data": [
        {
          "label": "All YH graduates",
          "values": {
            "employment": 81
          }
        },
        {
          "label": "Data/IT graduates",
          "values": {
            "employment": 69
          }
        }
      ],
      "sourceIds": [
        "myh-employment-2025"
      ],
      "note": "Employment in any occupation approximately one year after graduation. Overall survey response rate: 42%."
    },
    {
      "id": "sweden-technology-demand",
      "title": "Selected programming languages in Swedish advertisements",
      "subtitle": "90,404 system developer advertisements with identified competencies between 2016 and 2026",
      "type": "horizontal-bar",
      "unit": "%",
      "scale": "percentage",
      "series": [
        {
          "key": "demand",
          "label": "Share of advertisements",
          "color": "#a7435b"
        }
      ],
      "data": [
        {
          "label": "Java",
          "values": {
            "demand": 22
          }
        },
        {
          "label": "C#",
          "values": {
            "demand": 19.9
          }
        },
        {
          "label": "JavaScript",
          "values": {
            "demand": 18.4
          }
        },
        {
          "label": "Python",
          "values": {
            "demand": 12.5
          }
        },
        {
          "label": "C++",
          "values": {
            "demand": 10.8
          }
        }
      ],
      "sourceIds": [
        "jobbtrender-sweden"
      ],
      "note": "Snapshot accessed 11 December 2026. Advertisements may contain multiple competencies. Percentages do not represent current vacancies alone."
    },
    {
      "id": "gothenburg-technology-demand",
      "title": "Selected technical competencies in Gothenburg",
      "subtitle": "38,039 software and system developer advertisements with identified competencies between 2016 and 2026",
      "type": "horizontal-bar",
      "unit": "%",
      "scale": "percentage",
      "series": [
        {
          "key": "demand",
          "label": "Share of advertisements",
          "color": "#a7435b"
        }
      ],
      "data": [
        {
          "label": "Java",
          "values": {
            "demand": 17.5
          }
        },
        {
          "label": "C++",
          "values": {
            "demand": 16
          }
        },
        {
          "label": "Python",
          "values": {
            "demand": 14.7
          }
        },
        {
          "label": "C#",
          "values": {
            "demand": 14.2
          }
        },
        {
          "label": ".NET",
          "values": {
            "demand": 13.1
          }
        },
        {
          "label": "Automotive",
          "values": {
            "demand": 12.5
          }
        },
        {
          "label": "JavaScript",
          "values": {
            "demand": 12
          }
        },
        {
          "label": "Embedded systems",
          "values": {
            "demand": 10.8
          }
        }
      ],
      "sourceIds": [
        "jobbtrender-gothenburg"
      ],
      "note": "Snapshot accessed 11 December 2026. Competencies include programming languages and industry-specific knowledge. The occupational grouping differs from the national chart."
    },
    {
      "id": "ai-productivity",
      "title": "AI productivity: Expectations versus reality (2025)",
      "subtitle": "Change in task completion time",
      "type": "horizontal-bar",
      "unit": "%",
      "series": [
        {
          "key": "change",
          "label": "Change in completion time",
          "color": "#a7435b"
        }
      ],
      "data": [
        {
          "label": "Expected before experiment",
          "values": {
            "change": -24
          }
        },
        {
          "label": "Perceived after experiment",
          "values": {
            "change": -20
          }
        },
        {
          "label": "Actual measured result",
          "values": {
            "change": 19
          }
        }
      ],
      "sourceIds": [
        "metr-2025"
      ],
      "note": "Negative values indicate faster task completion. Positive values indicate slower completion. This experiment reflects a specific group of developers and AI tools available in early 2025."
    }
  ],
  "sources": [
    {
      "id": "computer-history",
      "organization": "Computer History Museum",
      "title": "Computing History Timeline",
      "url": "https://www.computerhistory.org/timeline/",
      "note": "Historical development of computers and software."
    },
    {
      "id": "ibm-database",
      "organization": "IBM",
      "title": "The relational database",
      "url": "https://www.ibm.com/history/relational-database"
    },
    {
      "id": "oracle-java",
      "organization": "Oracle",
      "title": "Java",
      "url": "https://www.oracle.com/java/"
    },
    {
      "id": "microsoft-dotnet",
      "organization": "Microsoft",
      "title": ".NET",
      "url": "https://dotnet.microsoft.com/"
    },
    {
      "id": "dora-2025",
      "organization": "DORA",
      "title": "State of AI-assisted Software Development",
      "year": 2025,
      "url": "https://dora.dev/research/2025/"
    },
    {
      "id": "stackoverflow-timeseries",
      "organization": "Stack Exchange Inc.",
      "title": "Programming, scripting, and markup languages — historical data",
      "year": 2026,
      "url": "https://survey.stackoverflow.co/2026/technology/data/languages-timeseries",
      "note": "Stack Overflow Developer Survey 2026. Data licensed under ODbL 1.0."
    },
    {
      "id": "mdn-javascript",
      "organization": "MDN Web Docs",
      "title": "JavaScript",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript"
    },
    {
      "id": "nodejs",
      "organization": "Node.js",
      "title": "Introduction to Node.js",
      "url": "https://nodejs.org/en/learn/getting-started/introduction-to-nodejs"
    },
    {
      "id": "typescript",
      "organization": "Microsoft",
      "title": "TypeScript",
      "url": "https://www.typescriptlang.org/"
    },
    {
      "id": "python-applications",
      "organization": "Python Software Foundation",
      "title": "Applications for Python",
      "url": "https://www.python.org/about/apps/"
    },
    {
      "id": "arbetsformedlingen-2023",
      "organization": "Arbetsförmedlingen",
      "title": "Långsiktig yrkesområdesanalys: Data och it",
      "year": 2023,
      "url": "https://arbetsformedlingen.se/download/18.5f890e31185c874ca00f43/1675237491941/langsiktig-yrkesomr%C3%A5desanalys-inom-data-och-it-2023.pdf#page=11",
      "note": "February 2023. Table 2 on page 11."
    },
    {
      "id": "myh-employment-2025",
      "organization": "Swedish National Agency for Higher Vocational Education",
      "title": "Svårare att få arbete efter yrkeshögskoleexamen",
      "year": 2025,
      "url": "https://www.myh.se/nyhetsrum/nyheter/svarare-att-fa-arbete-efter-yrkeshogskoleexamen",
      "note": "17 December 2025. Survey of 2024 graduates; 42% response rate."
    },
    {
      "id": "jobbtrender-sweden",
      "organization": "Jobbtrender",
      "title": "Systemutvecklare/Programmerare",
      "year": 2026,
      "url": "https://www.jobbtrender.se/yrke/mjukvaru-och-systemutvecklare-mfl/systemutvecklareprogrammerare",
      "note": "Historical job advertisement snapshot covering 2016 to December 2026."
    },
    {
      "id": "jobbtrender-gothenburg",
      "organization": "Jobbtrender",
      "title": "Mjukvaru- och systemutvecklare i Göteborg",
      "year": 2026,
      "url": "https://www.jobbtrender.se/lan/vastra-gotalands-lan/goteborg?yrkesomrade=mjukvaru-och-systemutvecklare-mfl",
      "note": "Historical job advertisement snapshot covering 2016 to December 2026."
    },
    {
      "id": "metr-2025",
      "organization": "METR",
      "title": "Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity",
      "year": 2025,
      "url": "https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/"
    },
    {
      "id": "metr-2026",
      "organization": "METR",
      "title": "We are Changing our Developer Productivity Experiment Design",
      "year": 2026,
      "url": "https://metr.org/blog/2026-02-24-uplift-update/"
    },
    {
      "id": "wef-2025",
      "organization": "World Economic Forum",
      "title": "The Future of Jobs Report 2025",
      "year": 2025,
      "url": "https://www.weforum.org/publications/the-future-of-jobs-report-2025/",
      "note": "Report overview and employer expectations for 2025–2030."
    }
  ]
};
