
import type { ProjectTechnicalDetails } from "../types/project";
import { cvTechnicalDetails } from "./cvTechnicalDetails";

export const technicalDetails: ProjectTechnicalDetails[] = [
  {
    projectId: 4,

    introduction:
      "A closer look at the application's internal architecture, component responsibilities, communication patterns and engineering decisions. The following documentation explains how the implemented features work beyond the high-level system overview.",

    features: [
      {
        id: "ai-assistant",

        title: "AI Assistant",

        description:
          "A context-aware portfolio assistant that allows visitors to explore my technical skills, projects and professional experience through natural language conversations.",

        components: [
          {
            id: "ai-assistant-ui",
            name: "AIAssistant.tsx",
            layer: "frontend",
            responsibility:
              "Manages chat visibility, user input, conversation messages, conversation IDs, loading states and error feedback. Renders AI responses using Markdown.",
            reasoning:
              "React state provides a responsive interface that updates when messages are submitted or received. Keeping HTTP communication in a separate service reduces coupling between presentation and networking.",
            technologies: [
              "React",
              "TypeScript",
              "useState",
              "useEffect",
              "useRef",
              "ReactMarkdown",
              "Motion",
            ],
          },
          {
            id: "chat-api",
            name: "chatApi.ts",
            layer: "frontend",
            responsibility:
              "Serializes chat requests into JSON, communicates with the backend REST endpoint and converts unsuccessful HTTP responses into user-friendly errors.",
            reasoning:
              "Separating API communication from the UI makes network configuration and request handling easier to maintain.",
            technologies: [
              "Fetch API",
              "REST",
              "JSON",
              "Async/Await",
              "TypeScript",
            ],
          },
          {
            id: "chat-controller",
            name: "ChatController.java",
            layer: "controller",
            responsibility:
              "Exposes the POST /api/chat endpoint, validates incoming requests, identifies visitors by their remote IP address and checks request limits before delegating conversation processing.",
            reasoning:
              "The controller acts as the HTTP entry point while keeping conversation management and external AI communication outside the controller layer.",
            technologies: [
              "Spring Boot",
              "REST Controller",
              "Bean Validation",
              "Constructor Injection",
              "CORS",
            ],
          },
          {
            id: "chat-request",
            name: "ChatRequest.java",
            layer: "dto",
            responsibility:
              "Defines the incoming message and optional conversation identifier. Rejects blank messages and messages exceeding 1000 characters.",
            reasoning:
              "An explicit request contract improves validation and separates incoming API data from internal application state.",
            technologies: [
              "Java Records",
              "Jakarta Validation",
              "DTO Pattern",
            ],
          },
          {
            id: "chat-response",
            name: "ChatResponse.java",
            layer: "dto",
            responsibility:
              "Returns the generated AI reply together with the conversation identifier.",
            reasoning:
              "A dedicated response contract allows the frontend to maintain conversation continuity without accessing internal backend structures.",
            technologies: [
              "Java Records",
              "JSON Serialization",
              "DTO Pattern",
            ],
          },
          {
            id: "chat-service",
            name: "ChatService.java",
            layer: "service",
            responsibility:
              "Creates or retrieves conversations, prepares message history, requests AI-generated replies and retains up to 10 stored history messages.",
            reasoning:
              "Centralizing conversation rules in a service separates business logic from HTTP handling, storage implementation and external API communication.",
            technologies: [
              "Spring Service",
              "UUID",
              "Synchronization",
              "Constructor Injection",
              "Java Collections",
            ],
          },
          {
            id: "ai-service",
            name: "AiService.java",
            layer: "service",
            responsibility:
              "Loads portfolio instructions during initialization, constructs Gemini-compatible requests, communicates with the Gemini API and extracts generated text from responses.",
            reasoning:
              "Isolating provider-specific logic prevents conversation management from directly depending on Gemini's HTTP request and response format.",
            technologies: [
              "Spring RestClient",
              "Java HttpClient",
              "External API Integration",
              "System Instructions",
              "Timeout Configuration",
            ],
          },
          {
            id: "conversation-store",
            name: "ConversationStore.java",
            layer: "storage",
            responsibility:
              "Stores conversations in memory, tracks active requests, manages expiration and enforces a maximum capacity of 100 conversations.",
            reasoning:
              "Temporary portfolio conversations do not require permanent database storage. An in-memory implementation reduces infrastructure complexity while supporting bounded conversation management.",
            technologies: [
              "ConcurrentHashMap",
              "In-Memory Storage",
              "Synchronization",
              "Clock",
              "Scheduled Cleanup",
            ],
          },
          {
            id: "rate-limiter",
            name: "RateLimiter.java",
            layer: "security",
            responsibility:
              "Allows up to 10 chat requests per visitor within a one-minute window and removes expired request windows.",
            reasoning:
              "Public AI endpoints need resource protection because excessive requests can increase external API usage and reduce service availability.",
            technologies: [
              "Fixed-Window Rate Limiting",
              "ConcurrentHashMap",
              "Atomic Operations",
              "Clock",
              "Scheduled Cleanup",
            ],
          },
          {
            id: "portfolio-context",
            name: "portfolio-context.txt",
            layer: "configuration",
            responsibility:
              "Contains portfolio knowledge and instructions that guide the assistant's responses about my professional background, projects and technical skills.",
            reasoning:
              "Separating portfolio knowledge from Java code makes the assistant's instructions easier to maintain without changing conversation logic.",
            technologies: [
              "Classpath Resources",
              "System Instructions",
              "Context Grounding",
            ],
          },
          {
            id: "gemini-api",
            name: "Gemini API",
            layer: "external",
            responsibility:
              "Generates natural language responses using the supplied portfolio instructions and conversation messages.",
            reasoning:
              "Using an external language model enables natural language interaction without developing or hosting a custom machine learning model.",
            technologies: [
              "Generative AI",
              "REST API",
              "Gemini",
            ],
          },
          {
            id: "exception-handler",
            name: "GlobalExceptionHandler.java",
            layer: "exception",
            responsibility:
              "Converts validation failures, rate-limit exceptions, conversation capacity errors and external API communication failures into HTTP responses.",
            reasoning:
              "Centralized exception handling reduces duplicated error-handling logic and provides consistent responses without exposing internal exception details to visitors.",
            technologies: [
              "RestControllerAdvice",
              "ExceptionHandler",
              "HTTP Status Codes",
            ],
          },
        ],

        connections: [
          {
            from: "ai-assistant-ui",
            to: "chat-api",
            description:
              "Calls sendChatMessage() with the current message and optional conversation ID.",
          },
          {
            from: "chat-api",
            to: "chat-controller",
            description:
              "Sends an HTTP POST request to /api/chat.",
          },
          {
            from: "chat-controller",
            to: "chat-request",
            description:
              "Receives and validates the incoming request contract.",
          },
          {
            from: "chat-controller",
            to: "rate-limiter",
            description:
              "Checks the visitor's request allowance before conversation processing.",
          },
          {
            from: "chat-controller",
            to: "chat-service",
            description:
              "Delegates conversation processing through sendMessage().",
          },
          {
            from: "chat-service",
            to: "conversation-store",
            description:
              "Acquires, creates and updates temporary conversations.",
          },
          {
            from: "chat-service",
            to: "ai-service",
            description:
              "Formats conversation messages and requests an AI-generated reply.",
          },
          {
            from: "ai-service",
            to: "portfolio-context",
            description:
              "Loads portfolio instructions during service initialization.",
          },
          {
            from: "ai-service",
            to: "gemini-api",
            description:
              "Sends system instructions and conversation history to the external AI endpoint.",
          },
          {
            from: "chat-service",
            to: "chat-response",
            description:
              "Constructs the response containing the reply and conversation ID.",
          },
          {
            from: "exception-handler",
            to: "chat-controller",
            description:
              "Handles supported exceptions propagated during controller request processing.",
          },
        ],

        workflows: [
          {
            id: "chat-request-lifecycle",
            title: "AI Request Lifecycle",
            description:
              "The complete successful request flow from user interaction to AI response rendering.",

            steps: [
              {
                id: "user-input",
                title: "User submits a question",
                componentIds: ["ai-assistant-ui"],
                description:
                  "The frontend trims the message, checks its length, updates the displayed conversation and enables the loading state.",
              },
              {
                id: "http-request",
                title: "Send HTTP request",
                componentIds: ["chat-api"],
                description:
                  "The API service sends the message and existing conversation ID, if available, as JSON.",
              },
              {
                id: "validate-request",
                title: "Validate incoming data",
                componentIds: [
                  "chat-controller",
                  "chat-request",
                ],
                description:
                  "Spring Boot validates the request body before executing the controller method.",
              },
              {
                id: "check-rate-limit",
                title: "Check request allowance",
                componentIds: ["rate-limiter"],
                description:
                  "The backend checks whether the visitor has exceeded the permitted number of requests.",
              },
              {
                id: "retrieve-conversation",
                title: "Retrieve or create conversation",
                componentIds: [
                  "chat-service",
                  "conversation-store",
                ],
                description:
                  "The service retrieves an active conversation or creates a new conversation with a UUID when the identifier is missing or expired.",
              },
              {
                id: "prepare-history",
                title: "Prepare conversation context",
                componentIds: ["chat-service", "ai-service"],
                description:
                  "The existing history is copied and the new user message is appended using Gemini's expected message format.",
              },
              {
                id: "generate-reply",
                title: "Generate AI response",
                componentIds: [
                  "ai-service",
                  "portfolio-context",
                  "gemini-api",
                ],
                description:
                  "AiService sends the portfolio system instructions and prepared messages to Gemini and extracts the generated reply.",
              },
              {
                id: "update-history",
                title: "Update conversation history",
                componentIds: [
                  "chat-service",
                  "conversation-store",
                ],
                description:
                  "The successful user message and AI reply are stored. Older messages are removed when the history exceeds 10 messages, and the conversation activity timestamp is updated.",
              },
              {
                id: "return-response",
                title: "Return API response",
                componentIds: [
                  "chat-response",
                  "chat-controller",
                  "chat-api",
                ],
                description:
                  "The backend returns the generated reply and conversation ID as JSON.",
              },
              {
                id: "render-response",
                title: "Update the chat interface",
                componentIds: ["ai-assistant-ui"],
                description:
                  "React stores the returned conversation ID, displays the AI response as Markdown and clears the loading state.",
              },
            ],
          },
        ],

        decisions: [
          {
            title: "In-memory conversation storage",
            context:
              "The assistant needs temporary conversation continuity rather than permanent chat records.",
            decision:
              "Use a bounded ConcurrentHashMap instead of a persistent database.",
            reasoning:
              "Short-lived portfolio conversations can be managed without introducing database infrastructure.",
            benefits: [
              "Reduced infrastructure complexity",
              "Fast access to temporary conversation state",
              "No permanent conversation database",
            ],
            tradeOffs: [
              "Conversation history is lost after a server restart",
              "State is not shared across multiple backend instances",
            ],
            alternative:
              "Redis with expiration policies for distributed temporary storage.",
          },
          {
            title: "Bounded conversation history",
            context:
              "Sending an unlimited message history would increase request size and external AI usage.",
            decision:
              "Retain a maximum of 10 stored history messages per conversation.",
            reasoning:
              "A bounded history provides recent conversation context while limiting uncontrolled growth.",
            benefits: [
              "Predictable history size",
              "Reduced context growth",
              "Support for follow-up questions",
            ],
            tradeOffs: [
              "Older conversation details are discarded",
              "Message count does not guarantee a fixed token count",
            ],
            alternative:
              "Token-based history management combined with conversation summarization.",
          },
          {
            title: "Conversation synchronization",
            context:
              "Multiple requests may attempt to modify the same conversation concurrently.",
            decision:
              "Synchronize conversation processing and track active requests.",
            reasoning:
              "Serializing operations for the same conversation protects message ordering and prevents concurrent history modifications.",
            benefits: [
              "Consistent conversation history",
              "Protection against concurrent modifications",
              "Active conversations are protected from expiration",
            ],
            tradeOffs: [
              "Requests for the same conversation must wait",
              "External API latency can increase lock contention",
            ],
            alternative:
              "A per-conversation request queue or a redesigned asynchronous processing model.",
          },
          {
            title: "Conversation expiration and capacity",
            context:
              "Inactive conversations could accumulate and consume server memory.",
            decision:
              "Limit storage to 100 conversations and expire inactive conversations after 30 minutes.",
            reasoning:
              "Explicit capacity and expiration policies help control memory usage.",
            benefits: [
              "Bounded conversation count",
              "Automatic removal of inactive conversations",
              "Protection against unlimited session creation",
            ],
            tradeOffs: [
              "New conversations may be rejected when capacity is reached",
              "Returning visitors may lose expired conversation context",
            ],
            alternative:
              "Distributed storage with configurable capacity and eviction policies.",
          },
          {
            title: "Independent request rate limiting",
            context:
              "The public AI endpoint communicates with an external service that consumes resources.",
            decision:
              "Apply a fixed-window limit of 10 requests per remote IP address per minute.",
            reasoning:
              "A lightweight server-side limiter reduces excessive requests before calling the external AI provider.",
            benefits: [
              "Reduced unnecessary AI requests",
              "Protection against repeated submissions",
              "Simple implementation without external infrastructure",
            ],
            tradeOffs: [
              "Visitors sharing an IP address share the same allowance",
              "Fixed windows permit bursts near window boundaries",
              "Limits are not shared across backend instances",
            ],
            alternative:
              "Distributed token-bucket rate limiting using Redis.",
          },
          {
            title: "Server-side AI integration",
            context:
              "Direct browser communication with Gemini would risk exposing the API credential.",
            decision:
              "Perform Gemini communication exclusively through the Spring Boot backend.",
            reasoning:
              "Keeping the external API credential and system instructions on the server provides better control over requests and resource usage.",
            benefits: [
              "API credential remains outside frontend code",
              "Centralized request validation",
              "Centralized conversation and resource management",
            ],
            tradeOffs: [
              "Additional network hop",
              "Backend availability is required for AI interaction",
            ],
          },
          {
            title: "Static portfolio knowledge",
            context:
              "The assistant needs professional information specific to my portfolio.",
            decision:
              "Load a dedicated portfolio context file and include it as system instructions in AI requests.",
            reasoning:
              "A relatively small and curated knowledge source does not currently justify a retrieval system or vector database.",
            benefits: [
              "Simple knowledge management",
              "No additional retrieval infrastructure",
              "Consistent professional context",
            ],
            tradeOffs: [
              "Knowledge changes require application reinitialization",
              "System instructions cannot guarantee factual accuracy",
              "The full context is included in each AI request",
            ],
            alternative:
              "Retrieval-augmented generation if the knowledge base grows substantially.",
          },
        ],

        improvements: [
          {
            title: "Extract reusable chat logic",
            limitation:
              "AIAssistant.tsx currently manages both UI rendering and conversation state.",
            proposedSolution:
              "Introduce a custom useChat hook and separate the chat window when component complexity justifies the refactoring.",
          },
          {
            title: "Improve Gemini response parsing",
            limitation:
              "Nested map parsing assumes that several response fields and text parts are present.",
            proposedSolution:
              "Introduce typed response models and explicitly handle missing content, empty parts and blocked responses.",
          },
          {
            title: "Review synchronization boundaries",
            limitation:
              "Conversation locks are held during external API communication, which can increase contention and affect cleanup operations.",
            proposedSolution:
              "Review lock ordering and request coordination while preserving message consistency and active-request protection.",
          },
          {
            title: "Support distributed conversation storage",
            limitation:
              "Conversation state and request limits are local to a single backend instance.",
            proposedSolution:
              "Introduce shared temporary storage if deployment requirements include horizontal scaling.",
          },
          {
            title: "Preserve frontend conversation state",
            limitation:
              "Chat state is stored inside the homepage component and can be lost when navigating away.",
            proposedSolution:
              "Move conversation state to an appropriate shared state owner if persistent navigation behaviour is required.",
          },
          {
            title: "Standardize API configuration",
            limitation:
              "The AI and CV API services currently use different environment variable names for the backend URL.",
            proposedSolution:
              "Introduce a shared API configuration module with one consistent environment variable.",
          },
        ],
      },
      cvTechnicalDetails,
    ],
  },
];
