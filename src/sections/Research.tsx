import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  ChartNoAxesCombined,
  FileText,
  History,
} from "lucide-react";
import "./Research.css";

export default function Research() {
  return (
    <section id="research" className="research-preview">
      <header className="research-preview-header">
        <span className="research-preview-eyebrow">
          Research & Insights
        </span>

        <h2>Beyond the Code</h2>

        <p>
          Exploring software development, the changing technology
          landscape and my journey into the industry.
        </p>
      </header>

      <article className="research-preview-card">
        <div className="research-preview-category">
          <BookOpen size={18} aria-hidden="true" />
          <span>Research & Personal Reflection</span>
        </div>

        <h3>Software Development: Then, Now & What's Next</h3>

        <p className="research-preview-description">
          An exploration of how software development has evolved,
          how the Swedish job market is changing and what these
          developments mean for junior developers entering the
          industry today.
        </p>

        <div className="research-preview-stats">
          <div className="research-preview-stat">
            <History size={22} aria-hidden="true" />
            <strong>6</strong>
            <span>Sections</span>
          </div>

          <div className="research-preview-stat">
            <ChartNoAxesCombined size={22} aria-hidden="true" />
            <strong>5</strong>
            <span>Interactive charts</span>
          </div>

          <div className="research-preview-stat">
            <FileText size={22} aria-hidden="true" />
            <strong>17</strong>
            <span>Research sources</span>
          </div>
        </div>

        <Link
          to="/developer-research"
          className="research-preview-link"
        >
          Read full article
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </article>
    </section>
  );
}