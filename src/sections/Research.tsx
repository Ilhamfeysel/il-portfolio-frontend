
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  ChartNoAxesCombined,
  FileText,
  History,
} from "lucide-react";

import "./Research.css";

function Research() {
  return (
    <section id="research" className="research-preview">
      <div className="research-preview-heading">
        <p className="section-label">
          RESEARCH & INSIGHTS
        </p>

        <h2>Beyond the Code</h2>

        <p className="research-preview-intro">
          Exploring software development, the changing
          technology landscape and my journey into the
          industry.
        </p>
      </div>

      <article className="research-preview-card">
        <div className="research-preview-category">
          <BookOpen size={18} aria-hidden="true" />

          <span>Research & Personal Reflection</span>
        </div>

        <h3>
          Software Development: Then, Now & What's Next
        </h3>

        <p className="research-preview-description">
          From the history of programming to the Swedish
          job market, artificial intelligence and the
          challenges facing junior developers. An exploration
          of how the industry has evolved and what it means
          for my journey as a software developer.
        </p>

        <div className="research-preview-stats">
          <div className="research-preview-stat">
            <History size={22} aria-hidden="true" />

            <div>
              <strong>8</strong>
              <span>Article sections</span>
            </div>
          </div>

          <div className="research-preview-stat">
            <ChartNoAxesCombined
              size={22}
              aria-hidden="true"
            />

            <div>
              <strong>9</strong>
              <span>Interactive charts</span>
            </div>
          </div>

          <div className="research-preview-stat">
            <FileText size={22} aria-hidden="true" />

            <div>
              <strong>21</strong>
              <span>Research sources</span>
            </div>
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

export default Research;
