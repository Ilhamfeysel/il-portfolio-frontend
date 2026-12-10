
import { BookOpen, ChevronDown, ExternalLink } from "lucide-react";

import type { ResearchSource } from "../../types/research";

import "./ResearchReferences.css";

interface ResearchReferencesProps {
  sources: ResearchSource[];
}

export default function ResearchReferences({
  sources,
}: ResearchReferencesProps) {
  return (
    <section
      className="research-references"
      id="research-references"
      aria-label="Sources and references"
    >
      <details className="research-references-details">
        <summary className="research-references-summary">
          <BookOpen
            size={24}
            className="research-references-icon"
            aria-hidden="true"
          />

          <div className="research-references-heading">
            <h2>Sources & References</h2>

            <p>{sources.length} research sources</p>
          </div>

          <ChevronDown
            size={20}
            className="research-references-chevron"
            aria-hidden="true"
          />
        </summary>

        <ol className="research-references-list">
          {sources.map((source, index) => (
            <li
              className="research-reference-item"
              key={source.id}
              id={`reference-${source.id}`}
            >
              <span
                className="research-reference-number"
                aria-hidden="true"
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="research-reference-content">
                <div className="research-reference-meta">
                  <span>{source.organization}</span>

                  {source.year && (
                    <span>{source.year}</span>
                  )}
                </div>

                <h3>{source.title}</h3>

                {source.note && (
                  <p className="research-reference-note">
                    {source.note}
                  </p>
                )}

                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="research-reference-link"
                  aria-label={`View original source: ${source.title} (opens in a new tab)`}
                >
                  View original source

                  <ExternalLink
                    size={14}
                    aria-hidden="true"
                  />
                </a>
              </div>
            </li>
          ))}
        </ol>
      </details>
    </section>
  );
}
