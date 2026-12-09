
import type { TechnicalFeature } from "../types/project";

export const cvTechnicalDetails: TechnicalFeature = {
  id: "cv-download",

  title: "CV Request & Download",

  description:
    "An automated CV download workflow that combines visitor information collection, email notifications, temporary access control and protected PDF delivery.",

  components: [
    {
      id: "cv-modal",
      name: "CVRequestModal.tsx",
      layer: "frontend",
      responsibility:
        "Collects visitor information, manages controlled form fields and displays submission, success and error states through a native HTML dialog.",
      reasoning:
        "Separating form presentation from API communication keeps the component focused on user interaction and accessibility.",
      technologies: [
        "React",
        "TypeScript",
        "useState",
        "useEffect",
        "useRef",
        "useId",
        "HTML Dialog",
      ],
    },
    {
      id: "cv-api",
      name: "cvService.ts",
      layer: "frontend",
      responsibility:
        "Submits visitor information, receives a download token, requests the PDF and initiates a browser download using a Blob and temporary object URL.",
      reasoning:
        "Encapsulating the two-step HTTP workflow prevents the UI component from managing network configuration and binary file handling.",
      technologies: [
        "Fetch API",
        "REST",
        "JSON",
        "Blob",
        "Object URL",
        "Async/Await",
      ],
    },
    {
      id: "cv-request-controller",
      name: "CVRequestController.java",
      layer: "controller",
      responsibility:
        "Handles POST /api/cv/request, validates visitor information, checks rate limits, triggers email notification and generates a download token.",
      reasoning:
        "Provides a dedicated HTTP entry point while delegating email delivery, rate limiting and token management to specialized components.",
      technologies: [
        "Spring Boot",
        "REST Controller",
        "Constructor Injection",
        "Bean Validation",
        "ResponseEntity",
      ],
    },
    {
      id: "cv-download-controller",
      name: "CVDownloadController.java",
      layer: "controller",
      responsibility:
        "Handles GET /api/cv/download, checks PDF availability, consumes a valid download token and returns the PDF as an attachment.",
      reasoning:
        "Separating file delivery from request processing allows each endpoint to focus on a distinct responsibility.",
      technologies: [
        "Spring Boot",
        "FileSystemResource",
        "HTTP Headers",
        "MediaType",
        "ResponseEntity",
      ],
    },
    {
      id: "cv-request-dto",
      name: "CVRequest.java",
      layer: "dto",
      responsibility:
        "Defines visitor information and enforces required fields, email format and maximum field lengths.",
      reasoning:
        "Server-side validation protects the application even when requests bypass frontend validation.",
      technologies: [
        "Java Records",
        "Jakarta Validation",
        "DTO Pattern",
      ],
    },
    {
      id: "cv-response-dto",
      name: "CVRequestResponse.java",
      layer: "dto",
      responsibility:
        "Defines the response containing a confirmation message and temporary download token.",
      reasoning:
        "Provides an explicit response contract without exposing internal token storage.",
      technologies: [
        "Java Records",
        "JSON Serialization",
        "DTO Pattern",
      ],
    },
    {
      id: "cv-request-service",
      name: "CVRequestService.java",
      layer: "service",
      responsibility:
        "Constructs an email containing the visitor's information and sends it to the portfolio owner through JavaMailSender.",
      reasoning:
        "Isolating email formatting and delivery prevents SMTP-specific logic from becoming part of the controller implementation.",
      technologies: [
        "JavaMailSender",
        "SimpleMailMessage",
        "SMTP",
        "Constructor Injection",
        "Exception Handling",
      ],
    },
    {
      id: "cv-token-service",
      name: "CVDownloadTokenService.java",
      layer: "service",
      responsibility:
        "Generates UUID-based download tokens, stores expiration timestamps and atomically removes tokens when they are consumed.",
      reasoning:
        "Centralizing token management provides consistent temporary access rules across both CV endpoints.",
      technologies: [
        "UUID",
        "ConcurrentHashMap",
        "Instant",
        "Duration",
        "Atomic Operations",
      ],
    },
    {
      id: "cv-rate-limiter",
      name: "CVRateLimiter.java",
      layer: "security",
      responsibility:
        "Allows three CV requests per remote IP address within a ten-minute window and removes expired request windows.",
      reasoning:
        "A separate rate limiter protects the email notification workflow without sharing the AI assistant's request allowance.",
      technologies: [
        "Fixed-Window Rate Limiting",
        "ConcurrentHashMap",
        "Clock",
        "Scheduled Cleanup",
      ],
    },
    {
      id: "smtp-service",
      name: "Gmail SMTP",
      layer: "external",
      responsibility:
        "Provides email delivery for CV request notifications.",
      reasoning:
        "Using an existing email provider avoids implementing and maintaining a dedicated email delivery infrastructure.",
      technologies: [
        "SMTP",
        "Gmail",
        "Email Integration",
      ],
    },
    {
      id: "cv-file-storage",
      name: "Private PDF Storage",
      layer: "storage",
      responsibility:
        "Stores the CV outside the public frontend assets using a configurable backend file path.",
      reasoning:
        "Keeping the PDF outside public assets allows the backend to control access through temporary download tokens.",
      technologies: [
        "FileSystemResource",
        "PDF",
        "File System",
        "External Configuration",
      ],
    },
    {
      id: "cv-exception-handler",
      name: "GlobalExceptionHandler.java",
      layer: "exception",
      responsibility:
        "Maps validation errors, rate-limit exceptions, email failures and unexpected exceptions to appropriate HTTP responses.",
      reasoning:
        "Centralized exception handling reduces duplication and prevents internal exception details from being exposed directly to visitors.",
      technologies: [
        "RestControllerAdvice",
        "ExceptionHandler",
        "HTTP Status Codes",
      ],
    },
  ],

  connections: [
    {
      from: "cv-modal",
      to: "cv-api",
      description:
        "Calls downloadCV() with the submitted visitor information.",
    },
    {
      from: "cv-api",
      to: "cv-request-controller",
      description:
        "Sends visitor information through POST /api/cv/request.",
    },
    {
      from: "cv-request-controller",
      to: "cv-request-dto",
      description:
        "Receives and validates the incoming request body.",
    },
    {
      from: "cv-request-controller",
      to: "cv-rate-limiter",
      description:
        "Checks the visitor's request allowance before sending an email.",
    },
    {
      from: "cv-request-controller",
      to: "cv-request-service",
      description:
        "Delegates email notification processing.",
    },
    {
      from: "cv-request-service",
      to: "smtp-service",
      description:
        "Sends the notification through JavaMailSender and the configured SMTP provider.",
    },
    {
      from: "cv-request-controller",
      to: "cv-token-service",
      description:
        "Generates a temporary download token after successful notification processing.",
    },
    {
      from: "cv-request-controller",
      to: "cv-response-dto",
      description:
        "Constructs the confirmation response containing the token.",
    },
    {
      from: "cv-api",
      to: "cv-download-controller",
      description:
        "Requests the PDF through GET /api/cv/download with the encoded token.",
    },
    {
      from: "cv-download-controller",
      to: "cv-token-service",
      description:
        "Consumes the token and checks its expiration timestamp.",
    },
    {
      from: "cv-download-controller",
      to: "cv-file-storage",
      description:
        "Checks file availability and returns the configured PDF resource.",
    },
    {
      from: "cv-exception-handler",
      to: "cv-request-controller",
      description:
        "Handles supported exceptions propagated during request processing.",
    },
    {
      from: "cv-exception-handler",
      to: "cv-download-controller",
      description:
        "Handles unexpected exceptions propagated during file delivery.",
    },
  ],

  workflows: [
    {
      id: "cv-request-lifecycle",
      title: "CV Request & Download Lifecycle",
      description:
        "The successful execution sequence from visitor information submission to browser PDF download.",

      steps: [
        {
          id: "submit-form",
          title: "Submit visitor information",
          componentIds: ["cv-modal"],
          description:
            "The visitor enters their name, email and optional company and message. The frontend applies input constraints and enables the submission state.",
        },
        {
          id: "send-cv-request",
          title: "Send CV request",
          componentIds: ["cv-api"],
          description:
            "The frontend serializes the form data and sends an HTTP POST request to the backend.",
        },
        {
          id: "validate-cv-request",
          title: "Validate request",
          componentIds: [
            "cv-request-controller",
            "cv-request-dto",
          ],
          description:
            "Spring Boot validates required fields, email format and maximum field lengths before executing the controller method.",
        },
        {
          id: "check-cv-rate-limit",
          title: "Check request allowance",
          componentIds: ["cv-rate-limiter"],
          description:
            "The backend checks whether the visitor has exceeded three requests within the current ten-minute window.",
        },
        {
          id: "notify-owner",
          title: "Send email notification",
          componentIds: [
            "cv-request-service",
            "smtp-service",
          ],
          description:
            "The service constructs an email containing the visitor's information and sends it to the portfolio owner.",
        },
        {
          id: "generate-download-token",
          title: "Generate download token",
          componentIds: ["cv-token-service"],
          description:
            "After successful notification processing, a UUID token is generated and stored with a five-minute expiration timestamp.",
        },
        {
          id: "return-download-token",
          title: "Return download authorization",
          componentIds: [
            "cv-request-controller",
            "cv-response-dto",
          ],
          description:
            "The backend returns an HTTP 200 response containing the confirmation message and download token.",
        },
        {
          id: "request-pdf",
          title: "Request PDF",
          componentIds: [
            "cv-api",
            "cv-download-controller",
          ],
          description:
            "The frontend sends a second HTTP request containing the encoded download token.",
        },
        {
          id: "check-pdf",
          title: "Check file availability",
          componentIds: [
            "cv-download-controller",
            "cv-file-storage",
          ],
          description:
            "The backend checks whether the configured PDF exists and is readable. An unavailable file results in HTTP 404.",
        },
        {
          id: "consume-token",
          title: "Consume download token",
          componentIds: ["cv-token-service"],
          description:
            "The token is atomically removed from storage and its expiration timestamp is checked. Invalid, expired or previously consumed tokens result in HTTP 403.",
        },
        {
          id: "return-pdf",
          title: "Return PDF attachment",
          componentIds: ["cv-download-controller"],
          description:
            "The backend returns the PDF with application/pdf content type, attachment disposition and no-store cache-control headers.",
        },
        {
          id: "browser-download",
          title: "Initiate browser download",
          componentIds: ["cv-api", "cv-modal"],
          description:
            "The frontend converts the response into a Blob, creates a temporary object URL, initiates the browser download and displays a success message.",
        },
      ],
    },
    {
      id: "token-lifecycle",
      title: "Single-Use Token Lifecycle",
      description:
        "How temporary download authorization is created, validated and invalidated.",

      steps: [
        {
          id: "create-token",
          title: "Create token",
          componentIds: ["cv-token-service"],
          description:
            "Generate a random UUID and store it with an expiration timestamp five minutes in the future.",
        },
        {
          id: "present-token",
          title: "Present token",
          componentIds: [
            "cv-api",
            "cv-download-controller",
          ],
          description:
            "The frontend includes the token in the PDF download request.",
        },
        {
          id: "remove-token",
          title: "Atomically remove token",
          componentIds: ["cv-token-service"],
          description:
            "ConcurrentHashMap.remove() retrieves and removes the stored expiration timestamp in one operation.",
        },
        {
          id: "validate-expiration",
          title: "Validate expiration",
          componentIds: ["cv-token-service"],
          description:
            "Authorization succeeds only if the removed token existed and its expiration timestamp is still in the future.",
        },
        {
          id: "prevent-token-reuse",
          title: "Prevent token reuse",
          componentIds: [
            "cv-token-service",
            "cv-download-controller",
          ],
          description:
            "Subsequent requests using the consumed token are rejected because the token no longer exists in storage.",
        },
      ],
    },
  ],

  decisions: [
    {
      title: "Two-step download workflow",
      context:
        "The application needs to collect visitor information before granting access to the CV.",
      decision:
        "Separate request processing and PDF delivery into two REST endpoints.",
      reasoning:
        "Independent endpoints provide explicit responsibilities for notification processing and file delivery.",
      benefits: [
        "Separation of responsibilities",
        "Explicit download authorization",
        "Independent endpoint behaviour",
      ],
      tradeOffs: [
        "Requires two HTTP requests",
        "The second request can fail after notification succeeds",
      ],
      alternative:
        "Return the PDF directly from the validated POST request.",
    },
    {
      title: "Single-use temporary download tokens",
      context:
        "A permanent public PDF URL would allow visitors to bypass the request workflow.",
      decision:
        "Generate UUID tokens with a five-minute lifetime and consume them atomically.",
      reasoning:
        "Short-lived tokens limit the authorization period, while atomic removal prevents repeated authorization using the same token.",
      benefits: [
        "Temporary download authorization",
        "Protection against token reuse",
        "No user account required",
      ],
      tradeOffs: [
        "A failed transfer after token consumption requires new authorization",
        "Tokens are lost when the backend restarts",
        "Anyone possessing a valid token can use it",
      ],
      alternative:
        "A short-lived signed URL or direct PDF response.",
    },
    {
      title: "Private PDF storage",
      context:
        "The CV should not be directly accessible through public frontend assets.",
      decision:
        "Store the PDF at a configurable backend file-system location.",
      reasoning:
        "Backend-controlled file delivery allows access checks before returning the document.",
      benefits: [
        "No permanent public PDF asset",
        "Configurable deployment location",
        "Independent document management",
      ],
      tradeOffs: [
        "The PDF must be provisioned during deployment",
        "Missing or unreadable files prevent downloads",
      ],
      alternative:
        "Private object storage with controlled document access.",
    },
    {
      title: "Synchronous email notification",
      context:
        "The portfolio owner wants to receive visitor information before granting CV access.",
      decision:
        "Send the email notification before generating the download token.",
      reasoning:
        "The request workflow only grants access after the email service completes successfully.",
      benefits: [
        "Straightforward execution sequence",
        "Immediate notification processing",
        "No message queue infrastructure",
      ],
      tradeOffs: [
        "SMTP latency increases request duration",
        "Email service failure prevents CV access",
        "Successful SMTP submission does not guarantee inbox delivery",
      ],
      alternative:
        "Asynchronous notification processing with a retry mechanism.",
    },
    {
      title: "Independent CV rate limiting",
      context:
        "CV requests generate email notifications and should have different limits from AI requests.",
      decision:
        "Allow three requests per remote IP address within a ten-minute window.",
      reasoning:
        "Separate limits provide feature-specific resource protection.",
      benefits: [
        "Reduced repeated email notifications",
        "Independent AI and CV request allowances",
        "Simple server-side implementation",
      ],
      tradeOffs: [
        "Shared IP addresses share the same allowance",
        "Failed email attempts consume request allowance",
        "Limits are local to one backend instance",
      ],
      alternative:
        "A reusable rate-limiting component with configurable policies.",
    },
    {
      title: "Validation at both application boundaries",
      context:
        "Frontend validation alone cannot protect a public REST endpoint.",
      decision:
        "Combine HTML input constraints with Jakarta Bean Validation.",
      reasoning:
        "Frontend constraints improve usability while backend validation enforces the request contract independently.",
      benefits: [
        "Immediate user feedback",
        "Server-side enforcement",
        "Consistent request structure",
      ],
      tradeOffs: [
        "Validation constraints exist in multiple places",
        "Frontend and backend rules must remain aligned",
      ],
    },
    {
      title: "Native HTML dialog",
      context:
        "The CV request form needs an accessible modal interface.",
      decision:
        "Use the native dialog element with React state and accessibility attributes.",
      reasoning:
        "Native dialog behaviour provides modal presentation and focus management without an additional modal library.",
      benefits: [
        "Reduced dependency requirements",
        "Native modal behaviour",
        "Accessible labels and descriptions",
      ],
      tradeOffs: [
        "React state must remain synchronized with dialog state",
        "Asynchronous submission requires careful close handling",
      ],
    },
  ],

  improvements: [
    {
      title: "Decouple email delivery from CV access",
      limitation:
        "An unavailable SMTP service prevents visitors from downloading the CV.",
      proposedSolution:
        "Evaluate asynchronous notification delivery with retries if download availability becomes more important than immediate notification processing.",
    },
    {
      title: "Improve expired token cleanup",
      limitation:
        "Expired tokens are cleaned up during token generation rather than through scheduled cleanup.",
      proposedSolution:
        "Introduce scheduled removal of expired tokens if application usage increases.",
    },
    {
      title: "Consolidate rate-limiting logic",
      limitation:
        "The AI and CV rate limiters contain similar fixed-window implementations.",
      proposedSolution:
        "Extract shared rate-limiting behaviour with configurable request limits and time windows while retaining independent feature policies.",
    },
    {
      title: "Reduce token exposure",
      limitation:
        "Download tokens are passed through URL query parameters, which may appear in infrastructure logs.",
      proposedSolution:
        "Review token transport, HTTPS configuration and request logging before production deployment.",
    },
    {
      title: "Improve HTTP error classification",
      limitation:
        "The generic exception handler may classify missing request parameters or malformed JSON as internal server errors.",
      proposedSolution:
        "Introduce specific exception handlers and tests for malformed requests and missing parameters.",
    },
    {
      title: "Review visitor data privacy",
      limitation:
        "Visitor information is transferred to and retained in an email inbox.",
      proposedSolution:
        "Define appropriate data retention, minimize collected information and provide clear privacy information before deployment.",
    },
    {
      title: "Share frontend data contracts",
      limitation:
        "CVFormData is declared independently in the modal and API service.",
      proposedSolution:
        "Maintain a single shared TypeScript interface to prevent the form and API contracts from diverging.",
    },
  ],
};
