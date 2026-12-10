
import type { DeveloperResearchArticle } from "../types/research";

export const developerResearch: DeveloperResearchArticle = {
  title: "Software Development: Then, Now & What's Next",

  subtitle:
    "Exploring the evolution of technology, the Swedish job market and my journey as a software developer.",

  author: "Ilham Feysel",

  publishedDate: "2026-12-10",

  sections: [
    {
      id: "where-my-journey-began",
      number: "01",
      title: "Where my journey began",
      blocks: [
        {
          type: "paragraph",
          text: "My interest in software development began during the COVID-19 pandemic. It was a period that made me increasingly curious about technology and the possibilities it could offer.",
        },
        {
          type: "paragraph",
          text: "I was drawn to problem-solving and the opportunity to create something from an idea. I also wanted to change my career and explore new professional opportunities.",
        },
        {
          type: "paragraph",
          text: "Another reason was flexibility. The possibility of working from different locations without being tied to one workplace was something I really valued.",
        },
        {
          type: "paragraph",
          text: "Through conversations with people working in technology and information I found online, software development appeared to offer good career opportunities and greater independence.",
        },
        {
          type: "paragraph",
          text: "In August 2023 I decided to turn that curiosity into a career by studying Java software development in Gothenburg, Sweden.",
        },
        {
          type: "paragraph",
          text: "However, by the time I graduated in May 2025 I began to question whether the industry I had imagined was the same industry I was entering.",
        },
        {
          type: "quote",
          text: "Was the job market changing? Were employers looking for different skills? Had artificial intelligence changed the expectations placed on junior developers? Or had I entered the industry with unrealistic expectations?",
        },
        {
          type: "paragraph",
          text: "These questions inspired me to explore how software development has evolved and what it means to become a developer today.",
        },
      ],
    },

    {
      id: "history-of-software-development",
      number: "02",
      title: "A journey through the history of software development",
      blocks: [
        {
          type: "paragraph",
          text: "Have you ever wondered why there are so many programming languages and why certain technologies become popular at different times?",
        },
        {
          type: "paragraph",
          text: "Software development has evolved alongside the problems businesses and society need to solve. New technologies do not necessarily replace older ones. They often introduce new ways of building software.",
          sourceIds: ["computer-history"],
        },
        {
          type: "timeline",
        },
        {
          type: "highlight",
          title: "Did you know?",
          text: "SQL originated in the 1970s and remains widely used today. A technology does not necessarily become irrelevant simply because something newer appears.",
          sourceIds: ["ibm-database", "stackoverflow-2025"],
        },
      ],
    },

    {
      id: "programming-languages",
      number: "03",
      title: "The evolution of programming languages",
      blocks: [
        {
          type: "paragraph",
          text: "Programming languages are designed to solve different kinds of problems. Their popularity is influenced by the applications developers build and the industries they work in.",
        },
        {
          type: "chart",
          chartId: "language-popularity",
        },
        {
          type: "heading",
          text: "Why do different languages become popular?",
        },
        {
          type: "paragraph",
          text: "Java is commonly associated with enterprise applications and backend systems. C# is closely connected to the .NET ecosystem and is also used in game development.",
          sourceIds: ["oracle-java", "microsoft-dotnet"],
        },
        {
          type: "paragraph",
          text: "JavaScript allows developers to create interactive web applications. With Node.js it can also be used on the server. TypeScript adds static typing to JavaScript and helps developers manage larger applications.",
          sourceIds: ["mdn-javascript", "nodejs", "typescript"],
        },
        {
          type: "paragraph",
          text: "Python is widely used in automation and data science. Its ecosystem also makes it useful for machine learning and artificial intelligence.",
          sourceIds: ["python-applications"],
        },
        {
          type: "paragraph",
          text: "SQL continues to play an important role in applications that need to store and retrieve structured information.",
          sourceIds: ["ibm-database"],
        },
        {
          type: "paragraph",
          text: "These different uses help explain why several programming languages can remain relevant at the same time. There is no single language that is the best choice for every application.",
        },
        {
          type: "highlight",
          title: "Popularity is not the same as demand",
          text: "A language may become less popular in international developer surveys while remaining valuable to employers in a particular country or industry.",
        },
        {
          type: "paragraph",
          text: "That is why I wanted to look more closely at Sweden.",
        },
      ],
    },

    {
      id: "swedish-job-market",
      number: "04",
      title: "The Swedish job market: Then and now",
      blocks: [
        {
          type: "paragraph",
          text: "When I decided to study software development in 2023 I believed I was entering an industry with strong employment opportunities. But how had the situation changed by the time I graduated?",
        },
        {
          type: "chart",
          chartId: "yh-employment",
        },
        {
          type: "paragraph",
          text: "Finding employment does not necessarily mean finding employment within the industry you studied for.",
        },
        {
          type: "highlight",
          title: "69% in employment",
          text: "In the 2025 follow-up survey, 69% of Data/IT graduates were employed. This includes employment outside the field they studied.",
          sourceIds: ["myh-employment-2025"],
        },
        {
          type: "highlight",
          title: "Nearly one in three",
          text: "Nearly one in three employed Data/IT graduates were working in jobs completely unrelated to their education.",
          sourceIds: ["myh-employment-2025"],
        },
        {
          type: "paragraph",
          text: "According to the Swedish National Agency for Higher Vocational Education, employers have become more selective and are prioritizing experienced professionals and specialist competencies.",
          sourceIds: ["myh-employment-2025"],
        },
        {
          type: "paragraph",
          text: "Economic conditions and changing technological requirements may both contribute to this development. However, it is difficult to determine exactly how much of the change is caused by artificial intelligence.",
          sourceIds: ["myh-employment-2025"],
        },
        {
          type: "paragraph",
          text: "For me these statistics help put my own experience into perspective. The challenge is no longer simply learning how to program. It is also finding an opportunity to apply that knowledge professionally.",
        },
      ],
    },

    {
      id: "technology-demand",
      number: "05",
      title: "What kind of developers does Sweden need?",
      blocks: [
        {
          type: "paragraph",
          text: "Before I started my education the Swedish technology sector had experienced substantial growth in advertised employment opportunities.",
          sourceIds: ["arbetsformedlingen-2023"],
        },
        {
          type: "chart",
          chartId: "developer-job-growth",
        },
        {
          type: "paragraph",
          text: "Software development was not the only area experiencing growth. Other technology professions also saw an increase in advertised demand between 2016 and 2021.",
          sourceIds: ["arbetsformedlingen-2023"],
        },
        {
          type: "chart",
          chartId: "it-occupation-growth",
        },
        {
          type: "paragraph",
          text: "Arbetsförmedlingen identified growing demand for both frontend and backend competencies during this period. Backend competencies experienced stronger growth.",
          sourceIds: ["arbetsformedlingen-2023"],
        },
        {
          type: "paragraph",
          text: "These findings help explain why studying software development appeared to be a reasonable career choice in 2023.",
        },
        {
          type: "heading",
          text: "Which technologies have Swedish employers been looking for?",
        },
        {
          type: "paragraph",
          text: "Historical job advertisements collected by Jobbtrender provide an interesting perspective on the technical competencies employers have requested over the past decade.",
          sourceIds: ["jobbtrender-sweden"],
        },
        {
          type: "chart",
          chartId: "sweden-technology-demand",
        },
        {
          type: "paragraph",
          text: "Java appears prominently in these historical advertisements despite the growing international popularity of Python.",
          sourceIds: [
            "jobbtrender-sweden",
            "stackoverflow-2025",
          ],
        },
        {
          type: "paragraph",
          text: "This shows why it is useful to understand the needs of your local job market rather than simply follow global technology trends.",
        },
        {
          type: "heading",
          text: "What about Gothenburg specifically?",
        },
        {
          type: "chart",
          chartId: "gothenburg-technology-demand",
        },
        {
          type: "paragraph",
          text: "C++ appears prominently in Gothenburg alongside Java and Python. Automotive and embedded systems are also visible among the requested competencies.",
          sourceIds: ["jobbtrender-gothenburg"],
        },
        {
          type: "paragraph",
          text: "As someone who studied and is looking for employment in Gothenburg, I find this local perspective particularly useful.",
        },
        {
          type: "highlight",
          title: "Understanding the statistics",
          text: "These figures represent cumulative demand between 2016 and 2026. They do not represent current vacancies alone. The national and Gothenburg datasets also cover different occupational groupings.",
          sourceIds: [
            "jobbtrender-sweden",
            "jobbtrender-gothenburg",
          ],
        },
      ],
    },

    {
      id: "junior-developer-reality",
      number: "06",
      title: "The reality of being a junior developer",
      subtitle:
        "How do you gain experience when experience is already a requirement?",
      blocks: [
        {
          type: "paragraph",
          text: "One of the most interesting contradictions in software development is that demand for experienced developers can coexist with limited opportunities for newly graduated developers.",
          sourceIds: ["myh-employment-2025"],
        },
        {
          type: "paragraph",
          text: "For someone entering the industry, learning to program is only the beginning. Finding the first opportunity to apply that knowledge professionally can be a challenge in itself.",
        },
        {
          type: "heading",
          text: "Not all specializations offer the same opportunities",
        },
        {
          type: "chart",
          chartId: "yh-specialization-employment",
        },
        {
          type: "heading",
          text: "Why has entering the industry become harder?",
        },
        {
          type: "highlight",
          title: "Economic conditions",
          text: "A weaker economy can make employers more cautious about recruitment and reduce opportunities for newly graduated professionals.",
          sourceIds: ["myh-employment-2025"],
        },
        {
          type: "highlight",
          title: "Experience requirements",
          text: "Employers are increasingly prioritizing experienced developers and specialist competencies according to MYH.",
          sourceIds: ["myh-employment-2025"],
        },
        {
          type: "highlight",
          title: "Artificial intelligence",
          text: "AI is introducing new ways of working and changing the skills developers may need. Its precise contribution to declining junior employment remains uncertain.",
          sourceIds: [
            "myh-employment-2025",
            "dora-2025",
          ],
        },
        {
          type: "heading",
          text: "Is education enough?",
        },
        {
          type: "paragraph",
          text: "As a newly graduated developer I have started to question what it really means to be job-ready.",
        },
        {
          type: "paragraph",
          text: "During my education I learned programming languages and frameworks. I worked with databases and different software development methodologies. However, completing an education and becoming an experienced software engineer are two different things.",
        },
        {
          type: "paragraph",
          text: "This is why I continue building independent projects and exploring software architecture. I want to strengthen my understanding of how complete applications work.",
        },
        {
          type: "paragraph",
          text: "But I also recognize that continuous learning is only part of the solution. Junior developers need employers who are willing to provide opportunities and mentorship.",
        },
        {
          type: "quote",
          text: "The industry cannot develop its next generation of experienced developers without giving beginners opportunities to become experienced.",
        },
      ],
    },

    {
      id: "ai-and-the-future",
      number: "07",
      title: "AI and the future of software development",
      subtitle:
        "Is AI replacing developers or changing what it means to be one?",
      blocks: [
        {
          type: "paragraph",
          text: "Throughout the history of software development new technologies have changed how developers work. Artificial intelligence introduces another shift.",
        },
        {
          type: "paragraph",
          text: "Developers can now use natural language to generate code and explore technical solutions. AI can also assist with debugging and documentation.",
          sourceIds: ["dora-2025"],
        },
        {
          type: "quote",
          text: "Generating code and engineering reliable software are not the same thing.",
        },
        {
          type: "paragraph",
          text: "The interesting question is not simply whether AI can write code. It is whether it can understand the requirements and consequences behind that code.",
        },
        {
          type: "heading",
          text: "Does AI actually make developers faster?",
        },
        {
          type: "paragraph",
          text: "In July 2025 METR published an experiment involving 16 experienced software developers completing 246 real-world programming tasks. The results were surprising.",
          sourceIds: ["metr-2025"],
        },
        {
          type: "chart",
          chartId: "ai-productivity",
        },
        {
          type: "paragraph",
          text: "The developers believed AI had helped them work faster. However, the measured results showed the opposite in this particular experiment.",
          sourceIds: ["metr-2025"],
        },
        {
          type: "paragraph",
          text: "This does not mean AI always makes developers slower. The study involved experienced developers working on familiar repositories with AI tools available in early 2025.",
          sourceIds: ["metr-2025"],
        },
        {
          type: "paragraph",
          text: "Instead, it illustrates why we should question assumptions about productivity rather than rely entirely on personal impressions.",
        },
        {
          type: "heading",
          text: "AI amplifies existing skills",
        },
        {
          type: "paragraph",
          text: "The 2025 DORA report describes AI as an amplifier of existing organizational strengths and weaknesses.",
          sourceIds: ["dora-2025"],
        },
        {
          type: "paragraph",
          text: "For me this highlights why understanding software fundamentals remains important. AI can generate a solution but I still need to understand whether it is correct and secure. I also need to consider whether the solution is maintainable and appropriate for the application.",
        },
        {
          type: "heading",
          text: "Which technology careers could grow by 2030?",
        },
        {
          type: "paragraph",
          text: "Despite concerns about automation, the World Economic Forum places software and application developers among the fastest-growing occupations projected through 2030.",
          sourceIds: ["wef-2025"],
        },
        {
          type: "chart",
          chartId: "future-technology-careers",
        },
        {
          type: "paragraph",
          text: "These projections suggest that software development could remain an important profession. However, global employment forecasts do not guarantee opportunities for junior developers in Sweden.",
          sourceIds: ["wef-2025"],
        },
        {
          type: "heading",
          text: "What does this mean for junior developers?",
        },
        {
          type: "paragraph",
          text: "The future of software development may not be about choosing between human developers and artificial intelligence. It may be about understanding how to combine human judgment with increasingly capable technology.",
        },
        {
          type: "quote",
          text: "If AI takes over some of the simpler programming tasks traditionally assigned to beginners, how will the next generation gain practical experience?",
        },
        {
          type: "paragraph",
          text: "This is a challenge worth exploring rather than a prediction that junior developers will disappear.",
        },
      ],
    },

    {
      id: "my-journey-forward",
      number: "08",
      title: "My journey forward",
      subtitle: "Learning, adapting and growing",
      blocks: [
        {
          type: "paragraph",
          text: "When I first became interested in software development I was attracted by technology and problem-solving. I was also interested in the career opportunities and freedom that a digital profession appeared to offer.",
        },
        {
          type: "paragraph",
          text: "Today my understanding of the industry is different. The opportunities that initially attracted me still matter but I have developed a more realistic perspective on what it takes to establish a career in software development.",
        },
        {
          type: "paragraph",
          text: "Rather than seeing my graduation as the end of my education, I see it as the beginning of my professional development.",
        },
        {
          type: "heading",
          text: "How I continue to grow",
        },
        {
          type: "highlight",
          title: "Understanding software architecture",
          text: "Learning not only how to build applications but why they are structured in particular ways and how different components work together.",
        },
        {
          type: "highlight",
          title: "Building practical projects",
          text: "Applying my knowledge through full-stack applications and learning from the technical challenges I encounter.",
        },
        {
          type: "highlight",
          title: "Exploring artificial intelligence",
          text: "Learning how to integrate AI into applications and use it as a development tool without becoming dependent on it.",
        },
        {
          type: "highlight",
          title: "Strengthening engineering skills",
          text: "Developing a deeper understanding of testing and security. Learning how technical decisions affect the reliability and maintainability of an application.",
        },
        {
          type: "highlight",
          title: "Understanding the industry",
          text: "Following labour market developments and researching emerging technologies. Adapting my learning to changing professional requirements.",
        },
        {
          type: "heading",
          text: "Final reflection",
        },
        {
          type: "paragraph",
          text: "Researching the history of software development has helped me put my own experience into perspective.",
        },
        {
          type: "paragraph",
          text: "Programming languages and employer expectations have changed throughout the history of the industry. My generation of developers is experiencing another period of transformation shaped partly by artificial intelligence and changing labour market conditions.",
        },
        {
          type: "paragraph",
          text: "I cannot control the direction of the job market but I can influence how I prepare for it.",
        },
        {
          type: "paragraph",
          text: "My ambition is not simply to become someone who knows how to write code. I want to understand problems and make thoughtful technical decisions that help me build meaningful software.",
        },
        {
          type: "paragraph",
          text: "The industry I entered may be different from the one I initially imagined but my curiosity about technology remains.",
        },
        {
          type: "quote",
          text: "My developer journey is still being written.",
        },
      ],
    },
  ],

  timeline: [
    {
      period: "1950s–1960s",
      title: "Business computing",
      description:
        "Businesses began using computers to automate administrative work and financial transactions. COBOL was developed specifically for business applications.",
      technologies: ["COBOL", "FORTRAN", "Mainframes"],
      sourceIds: ["computer-history"],
    },
    {
      period: "1970s",
      title: "The data revolution",
      description:
        "In 1970 IBM researcher Edgar F. Codd introduced the relational database model. SQL followed in the 1970s and provided a way to work with structured information.",
      technologies: ["SQL", "Relational databases", "C"],
      sourceIds: ["computer-history", "ibm-database"],
    },
    {
      period: "1980s",
      title: "Personal computers",
      description:
        "Personal computers opened up opportunities to develop desktop applications and operating systems. Software became increasingly accessible to everyday users.",
      technologies: ["C", "C++", "BASIC"],
      sourceIds: ["computer-history"],
    },
    {
      period: "1990s",
      title: "The internet era",
      description:
        "The growth of the internet introduced new possibilities for websites and online services. Applications could communicate across networks and reach users in different locations.",
      technologies: ["Java", "JavaScript", "PHP", "Python"],
      sourceIds: ["computer-history"],
    },
    {
      period: "2000s",
      title: "Enterprise systems",
      description:
        "Enterprise applications and e-commerce platforms expanded the ways businesses used software. Web services became an important part of digital business operations.",
      technologies: ["Java", "C#", ".NET", "SQL"],
      sourceIds: [
        "computer-history",
        "oracle-java",
        "microsoft-dotnet",
      ],
    },
    {
      period: "2010s",
      title: "Cloud and mobile development",
      description:
        "Smartphones and cloud computing introduced new approaches to building and delivering software. Interactive web applications also became an important part of modern development.",
      technologies: [
        "React",
        "Node.js",
        "Python",
        "TypeScript",
        "Docker",
      ],
      sourceIds: ["computer-history"],
    },
    {
      period: "2020s",
      title: "Artificial intelligence",
      description:
        "Generative AI introduces new ways to interact with software and generate code. Developers can use AI to assist with technical tasks throughout the development process.",
      technologies: [
        "Python",
        "AI APIs",
        "Large language models",
        "Cloud services",
      ],
      sourceIds: ["dora-2025"],
    },
  ],

  charts: [
    {
      id: "language-popularity",
      title: "Changing programming language popularity",
      subtitle:
        "Stack Overflow Developer Survey. Selected survey years.",
      type: "line",
      unit: "%",
      series: [
        {
          key: "javascript",
          label: "JavaScript",
          color: "#d4a72c",
        },
        {
          key: "python",
          label: "Python",
          color: "#4385b5",
        },
        {
          key: "java",
          label: "Java",
          color: "#c16b42",
        },
        {
          key: "csharp",
          label: "C#",
          color: "#8764b8",
        },
        {
          key: "typescript",
          label: "TypeScript",
          color: "#3178c6",
        },
        {
          key: "sql",
          label: "SQL",
          color: "#438568",
        },
      ],
      data: [
        {
          label: "2017",
          values: {
            javascript: 61.9,
            python: 31.7,
            java: 39.3,
            csharp: 33.8,
            typescript: 9.4,
            sql: 50.8,
          },
        },
        {
          label: "2018",
          values: {
            javascript: 69.8,
            python: 38.8,
            java: 45.3,
            csharp: 34.4,
            typescript: 17.4,
            sql: 57,
          },
        },
        {
          label: "2019",
          values: {
            javascript: 67.8,
            python: 41.7,
            java: 41.1,
            csharp: 31,
            typescript: 21.2,
            sql: 54.4,
          },
        },
        {
          label: "2025",
          values: {
            javascript: 66,
            python: 57.9,
            java: 29.4,
            csharp: 27.8,
            typescript: 43.6,
            sql: 58.6,
          },
        },
      ],
      sourceIds: [
        "stackoverflow-2017",
        "stackoverflow-2018",
        "stackoverflow-2019",
        "stackoverflow-2025",
      ],
      note: "Draft figures pending source verification. Respondents can select multiple languages. Survey populations may differ between years. These figures measure reported language usage rather than employment demand.",
    },

    {
      id: "yh-employment",
      title: "Employment among Swedish YH Data/IT graduates",
      subtitle: "Employment approximately one year after graduation",
      type: "line",
      unit: "%",
      series: [
        {
          key: "employment",
          label: "In employment",
          color: "#a7435b",
        },
      ],
      data: [
        { label: "2012", values: { employment: 82 } },
        { label: "2013", values: { employment: 80 } },
        { label: "2014", values: { employment: 77 } },
        { label: "2015", values: { employment: 78 } },
        { label: "2016", values: { employment: 84 } },
        { label: "2017", values: { employment: 91 } },
        { label: "2018", values: { employment: 90 } },
        { label: "2019", values: { employment: 90 } },
        { label: "2020", values: { employment: 84 } },
        { label: "2021", values: { employment: 84 } },
        { label: "2022", values: { employment: 92 } },
        { label: "2023", values: { employment: 85 } },
        { label: "2024", values: { employment: 74 } },
        { label: "2025", values: { employment: 69 } },
      ],
      sourceIds: [
        "myh-employment-2024",
        "myh-employment-2025",
      ],
      note: "Historical draft series pending verification. Survey years refer to earlier graduating cohorts. Employment includes jobs outside the field of study.",
    },

    {
      id: "developer-job-growth",
      title: "Software and system developer advertisements",
      subtitle: "Sweden between 2016 and 2021",
      type: "bar",
      unit: "number",
      series: [
        {
          key: "advertisements",
          label: "Job advertisements",
          color: "#a7435b",
        },
      ],
      data: [
        {
          label: "2016",
          values: { advertisements: 16840 },
        },
        {
          label: "2021",
          values: { advertisements: 29280 },
        },
      ],
      sourceIds: ["arbetsformedlingen-2023"],
      note: "Approximately 74% growth between 2016 and 2021. Figures and measurement units require final verification against the original report.",
    },

    {
      id: "it-occupation-growth",
      title: "Changing demand across IT occupations",
      subtitle: "Growth in advertised demand between 2016 and 2021",
      type: "horizontal-bar",
      unit: "%",
      series: [
        {
          key: "growth",
          label: "Growth",
          color: "#a7435b",
        },
      ],
      data: [
        {
          label: "IT security specialists",
          values: { growth: 271 },
        },
        {
          label: "System analysts and IT architects",
          values: { growth: 113 },
        },
        {
          label: "Software and system developers",
          values: { growth: 74 },
        },
        {
          label: "System administrators",
          values: { growth: 41 },
        },
        {
          label: "Network and system technicians",
          values: { growth: 25 },
        },
        {
          label: "Game and digital media developers",
          values: { growth: 16 },
        },
        {
          label: "Software testers",
          values: { growth: 12 },
        },
      ],
      sourceIds: ["arbetsformedlingen-2023"],
      note: "Draft figures from the 2023 occupational analysis. Advertised demand does not represent actual hires.",
    },

    {
      id: "sweden-technology-demand",
      title: "Requested programming languages in Sweden",
      subtitle:
        "90,404 system developer advertisements with identified competencies between 2016 and 2026",
      type: "horizontal-bar",
      unit: "%",
      series: [
        {
          key: "demand",
          label: "Share of advertisements",
          color: "#a7435b",
        },
      ],
      data: [
        {
          label: "Java",
          values: { demand: 22 },
        },
        {
          label: "C#",
          values: { demand: 19.9 },
        },
        {
          label: "JavaScript",
          values: { demand: 18.4 },
        },
        {
          label: "Python",
          values: { demand: 12.5 },
        },
        {
          label: "C++",
          values: { demand: 10.8 },
        },
      ],
      sourceIds: ["jobbtrender-sweden"],
      note: "Historical snapshot from December 2026. Advertisements may contain multiple competencies. Percentages do not represent current vacancies alone.",
    },

    {
      id: "gothenburg-technology-demand",
      title: "Requested technical competencies in Gothenburg",
      subtitle:
        "38,039 software and system developer advertisements with identified competencies between 2016 and 2026",
      type: "horizontal-bar",
      unit: "%",
      series: [
        {
          key: "demand",
          label: "Share of advertisements",
          color: "#a7435b",
        },
      ],
      data: [
        {
          label: "Java",
          values: { demand: 17.5 },
        },
        {
          label: "C++",
          values: { demand: 16 },
        },
        {
          label: "Python",
          values: { demand: 14.7 },
        },
        {
          label: "C#",
          values: { demand: 14.2 },
        },
        {
          label: ".NET",
          values: { demand: 13.1 },
        },
        {
          label: "Automotive",
          values: { demand: 12.5 },
        },
        {
          label: "JavaScript",
          values: { demand: 12 },
        },
        {
          label: "Embedded systems",
          values: { demand: 10.8 },
        },
      ],
      sourceIds: ["jobbtrender-gothenburg"],
      note: "Historical snapshot from December 2026. Competencies include programming languages and industry-specific knowledge. The occupational grouping differs from the national chart.",
    },

    {
      id: "yh-specialization-employment",
      title: "Employment after YH education",
      subtitle: "2024 follow-up survey",
      type: "horizontal-bar",
      unit: "%",
      series: [
        {
          key: "employment",
          label: "In employment",
          color: "#a7435b",
        },
      ],
      data: [
        {
          label: "All YH graduates",
          values: { employment: 84 },
        },
        {
          label: "Data/IT graduates",
          values: { employment: 74 },
        },
        {
          label: "Web developers",
          values: { employment: 69 },
        },
        {
          label: "Software testers",
          values: { employment: 67 },
        },
      ],
      sourceIds: ["myh-software-development-2025"],
      note: "Employment in any occupation. Draft figures require final verification against page 10 of the original report.",
    },

    {
      id: "ai-productivity",
      title: "AI productivity: Expectations versus reality",
      subtitle: "Change in task completion time",
      type: "horizontal-bar",
      unit: "%",
      series: [
        {
          key: "change",
          label: "Change in completion time",
          color: "#a7435b",
        },
      ],
      data: [
        {
          label: "Expected before experiment",
          values: { change: -24 },
        },
        {
          label: "Perceived after experiment",
          values: { change: -20 },
        },
        {
          label: "Actual measured result",
          values: { change: 19 },
        },
      ],
      sourceIds: ["metr-2025"],
      note: "Negative values indicate faster task completion. Positive values indicate slower completion. This experiment reflects a specific group of developers and AI tools available in early 2025.",
    },

    {
      id: "future-technology-careers",
      title: "Projected global employment growth",
      subtitle: "Selected technology occupations from 2025 to 2030",
      type: "horizontal-bar",
      unit: "%",
      series: [
        {
          key: "growth",
          label: "Projected growth",
          color: "#a7435b",
        },
      ],
      data: [
        {
          label: "Big data specialists",
          values: { growth: 120 },
        },
        {
          label: "FinTech engineers",
          values: { growth: 93 },
        },
        {
          label: "AI and machine learning specialists",
          values: { growth: 82 },
        },
        {
          label: "Software and application developers",
          values: { growth: 57 },
        },
        {
          label: "Data analysts and scientists",
          values: { growth: 41 },
        },
        {
          label: "Information security analysts",
          values: { growth: 39 },
        },
        {
          label: "DevOps engineers",
          values: { growth: 38 },
        },
      ],
      sourceIds: ["wef-2025"],
      note: "Approximate draft values from Figure 2.2. These are global employer projections rather than guaranteed employment growth or Swedish junior job forecasts.",
    },
  ],

  sources: [
    {
      id: "computer-history",
      organization: "Computer History Museum",
      title: "Computing History Timeline",
      url: "https://www.computerhistory.org/timeline/",
      note: "Historical development of computers and software.",
    },
    {
      id: "ibm-database",
      organization: "IBM",
      title: "The relational database",
      url: "https://www.ibm.com/history/relational-database",
    },
    {
      id: "stackoverflow-2017",
      organization: "Stack Overflow",
      title: "Developer Survey 2017",
      year: 2017,
      url: "https://survey.stackoverflow.co/2017/",
    },
    {
      id: "stackoverflow-2018",
      organization: "Stack Overflow",
      title: "Developer Survey 2018",
      year: 2018,
      url: "https://survey.stackoverflow.co/2018/",
    },
    {
      id: "stackoverflow-2019",
      organization: "Stack Overflow",
      title: "Developer Survey 2019",
      year: 2019,
      url: "https://survey.stackoverflow.co/2019/",
    },
    {
      id: "stackoverflow-2025",
      organization: "Stack Overflow",
      title: "Developer Survey 2025",
      year: 2025,
      url: "https://survey.stackoverflow.co/2025/technology/",
    },
    {
      id: "oracle-java",
      organization: "Oracle",
      title: "Java",
      url: "https://www.oracle.com/java/",
    },
    {
      id: "microsoft-dotnet",
      organization: "Microsoft",
      title: ".NET",
      url: "https://dotnet.microsoft.com/",
    },
    {
      id: "mdn-javascript",
      organization: "MDN Web Docs",
      title: "JavaScript",
      url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    },
    {
      id: "nodejs",
      organization: "Node.js",
      title: "Introduction to Node.js",
      url: "https://nodejs.org/en/learn/getting-started/introduction-to-nodejs",
    },
    {
      id: "typescript",
      organization: "Microsoft",
      title: "TypeScript",
      url: "https://www.typescriptlang.org/",
    },
    {
      id: "python-applications",
      organization: "Python Software Foundation",
      title: "Applications for Python",
      url: "https://www.python.org/about/apps/",
    },
    {
      id: "myh-employment-2024",
      organization:
        "Swedish National Agency for Higher Vocational Education",
      title: "Sysselsättning 2024",
      year: 2024,
      url: "https://www.myh.se/",
      note: "Direct report URL and historical figures pending verification.",
    },
    {
      id: "myh-employment-2025",
      organization:
        "Swedish National Agency for Higher Vocational Education",
      title: "Svårare att få arbete efter yrkeshögskoleexamen",
      year: 2025,
      url: "https://www.myh.se/",
      note: "Published 17 December 2025. Direct publication URL pending verification.",
    },
    {
      id: "myh-software-development-2025",
      organization:
        "Swedish National Agency for Higher Vocational Education",
      title: "Områdesanalys: Mjukvaruutveckling 2025",
      year: 2025,
      url: "https://www.myh.se/",
      note: "Page 10. Direct report URL pending verification.",
    },
    {
      id: "arbetsformedlingen-2023",
      organization: "Arbetsförmedlingen",
      title: "Långsiktig yrkesområdesanalys: Data och it",
      year: 2023,
      url: "https://arbetsformedlingen.se/",
      note: "February 2023. Table 2 on page 11. Direct report URL pending verification.",
    },
    {
      id: "jobbtrender-sweden",
      organization: "Jobbtrender",
      title: "Systemutvecklare/Programmerare",
      year: 2026,
      url: "https://www.jobbtrender.se/yrke/mjukvaru-och-systemutvecklare-mfl/systemutvecklareprogrammerare",
      note: "Historical job advertisement snapshot covering 2016 to December 2026.",
    },
    {
      id: "jobbtrender-gothenburg",
      organization: "Jobbtrender",
      title: "Mjukvaru- och systemutvecklare i Göteborg",
      year: 2026,
      url: "https://www.jobbtrender.se/lan/vastra-gotalands-lan/goteborg?yrkesomrade=mjukvaru-och-systemutvecklare-mfl",
      note: "Historical job advertisement snapshot covering 2016 to December 2026.",
    },
    {
      id: "metr-2025",
      organization: "METR",
      title:
        "Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity",
      year: 2025,
      url: "https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/",
    },
    {
      id: "dora-2025",
      organization: "DORA",
      title: "State of AI-assisted Software Development",
      year: 2025,
      url: "https://dora.dev/research/2025/",
    },
    {
      id: "wef-2025",
      organization: "World Economic Forum",
      title: "The Future of Jobs Report 2025",
      year: 2025,
      url: "https://www.weforum.org/publications/the-future-of-jobs-report-2025/",
      note: "Figure 2.2. Projected employment growth from 2025 to 2030.",
    },
  ],
};
