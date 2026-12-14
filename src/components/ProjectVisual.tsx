import type { ReactNode } from "react";
import "./ProjectVisual.css";

type ProjectVisualProps = {
  projectId: number;
};

type MiniWindowProps = {
  variant: string;
  title: string;
  label: string;
  children: ReactNode;
};

function MiniWindow({
  variant,
  title,
  label,
  children,
}: MiniWindowProps) {
  return (
    <div
      className={`visual visual-${variant}`}
      role="img"
      aria-label={label}
    >
      <div className="mini-window" aria-hidden="true">
        <div className="mini-window-top">
          <span className="mini-dots">● ● ●</span>
          <span>{title}</span>
        </div>

        {children}
      </div>
    </div>
  );
}

function JobTrackerVisual() {
  return (
    <MiniWindow
      variant="jobs"
      title="Application Tracker"
      label="Job application tracker illustration showing a Kanban board with applied, interview and offer columns"
    >
      <div className="mini-kanban">
        <div className="mini-column">
          <strong>Applied</strong>

          <div className="mini-task">
            <span>Frontend Developer</span>
            <small>Application sent</small>
          </div>

          <div className="mini-task">
            <span>Java Developer</span>
            <small>Application sent</small>
          </div>
        </div>

        <div className="mini-column">
          <strong>Interview</strong>

          <div className="mini-task">
            <span>Full-Stack Developer</span>
            <small>Interview scheduled</small>
          </div>
        </div>

        <div className="mini-column">
          <strong>Offer</strong>

          <div className="mini-task mini-success">
            <span>Software Developer</span>
            <small>Offer received ✓</small>
          </div>
        </div>
      </div>
    </MiniWindow>
  );
}

function HealthcareVisual() {
  return (
    <MiniWindow
      variant="health"
      title="Healthcare Appointments"
      label="Healthcare appointment system illustration showing a calendar with booked appointments"
    >
      <div className="mini-health-content">
        <div className="mini-health-heading">
          <strong>Appointments</strong>
          <span className="mini-pill">October 2026</span>
        </div>

        <div className="mini-calendar">
          {["M", "T", "W", "T", "F", "S", "S"].map(
            (day, index) => (
              <span
                key={`day-${index}`}
                className="mini-day-label"
              >
                {day}
              </span>
            )
          )}

          {Array.from({ length: 28 }, (_, index) => (
            <span
              key={`date-${index}`}
              className={
                [4, 11, 17, 23].includes(index)
                  ? "mini-date mini-booked"
                  : "mini-date"
              }
            >
              {index + 1}
            </span>
          ))}
        </div>

        <div className="mini-appointment">
          <span className="mini-appointment-dot" />
          <span>Patient consultation</span>
          <strong>10:30</strong>
        </div>
      </div>
    </MiniWindow>
  );
}

function LearningPlatformVisual() {
  return (
    <MiniWindow
      variant="learning"
      title="Learning Platform"
      label="Learning platform illustration showing a Java quiz and student progress"
    >
      <div className="mini-learning-content">
        <div className="mini-learning-heading">
          <div>
            <small>CLASSROOM</small>
            <strong>Java Fundamentals</strong>
          </div>

          <span className="mini-pill">Quiz active</span>
        </div>

        <div className="mini-quiz">
          <span>QUESTION 03 / 10</span>
          <strong>
            Which keyword creates a class in Java?
          </strong>

          <div className="mini-answer">function</div>
          <div className="mini-answer mini-selected">
            class ✓
          </div>
          <div className="mini-answer">object</div>
        </div>

        <div className="mini-progress">
          <span />
        </div>
      </div>
    </MiniWindow>
  );
}

function PortfolioVisual() {
  return (
    <MiniWindow
      variant="portfolio"
      title="Developer Portfolio"
      label="Developer portfolio illustration featuring a personal introduction, CV download and AI assistant"
    >
      <div className="mini-portfolio-content">
        <div className="mini-portfolio-profile">
          <small>HI, I'M</small>

          <strong className="mini-portfolio-name">
            Ilham Feysel
          </strong>

          <span className="mini-portfolio-role">
            Full-Stack Software Developer
          </span>

          <div className="mini-portfolio-description">
            <span />
            <span />
            <span />
          </div>

          <span className="mini-cv-button">
            ↓ Download CV
          </span>
        </div>

        <div className="mini-ai-chat">
          <div className="mini-ai-header">
            <span className="mini-ai-status" />
            AI Assistant
          </div>

          <div className="mini-ai-message">
            Hi! Ask me anything about Ilham.
          </div>

          <div className="mini-user-message">
            What does she build?
          </div>

          <div className="mini-ai-message">
            Full-stack applications and AI-powered solutions!
          </div>

          <div className="mini-ai-input">
            <span>Ask a question...</span>
            <strong>↑</strong>
          </div>
        </div>
      </div>
    </MiniWindow>
  );
}

function ProjectVisual({ projectId }: ProjectVisualProps) {
  switch (projectId) {
    case 1:
      return <JobTrackerVisual />;

    case 2:
      return <HealthcareVisual />;

    case 3:
      return <LearningPlatformVisual />;

    case 4:
      return <PortfolioVisual />;

    default:
      return null;
  }
}

export default ProjectVisual;