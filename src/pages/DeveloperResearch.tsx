
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUp,
  BookOpen,
  CalendarDays,
  UserRound,
} from "lucide-react";

import { developerResearch } from "../data/developerResearch";

import type { ResearchContentBlock } from "../types/research";

import ResearchTimeline from "../components/research/ResearchTimeline";
import ResearchChart from "../components/research/ResearchChart";
import ResearchReferences from "../components/research/ResearchReferences";

import "./DeveloperResearch.css";

export default function DeveloperResearch() {
  const {
    title,
    subtitle,
    author,
    publishedDate,
    sections,
    timeline,
    charts,
    sources,
  } = developerResearch;

  const formattedDate = new Date(
    `${publishedDate}T00:00:00`
  ).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const renderCitations = (sourceIds?: string[]) => {
    if (!sourceIds?.length) return null;

    return (
      <span className="research-inline-citations">
        {sourceIds.map((sourceId) => {
          const sourceIndex = sources.findIndex(
            (source) => source.id === sourceId
          );

          if (sourceIndex === -1) return null;

          const source = sources[sourceIndex];

          return (
            <a
              key={sourceId}
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              title={source.title}
              aria-label={`Source ${sourceIndex + 1}: ${source.title}`}
            >
              [{sourceIndex + 1}]
            </a>
          );
        })}
      </span>
    );
  };

  const renderBlock = (
    block: ResearchContentBlock,
    key: string
  ) => {
    switch (block.type) {
      case "paragraph":
        return (
          <p className="research-paragraph" key={key}>
            {block.text}
            {renderCitations(block.sourceIds)}
          </p>
        );

      case "heading":
        return (
          <h3 className="research-subheading" key={key}>
            {block.text}
          </h3>
        );

      case "quote":
        return (
          <blockquote
            className="research-quote"
            key={key}
          >
            <p>{block.text}</p>
          </blockquote>
        );

      case "highlight":
        return (
          <aside
            className="research-highlight"
            key={key}
          >
            <h3>{block.title}</h3>

            <p>
              {block.text}
              {renderCitations(block.sourceIds)}
            </p>
          </aside>
        );

      case "timeline":
        return (
          <ResearchTimeline
            key={key}
            items={timeline}
            sources={sources}
          />
        );

      case "chart": {
        const chart = charts.find(
          (item) => item.id === block.chartId
        );

        if (!chart) return null;

        return (
          <ResearchChart
            key={key}
            chart={chart}
            sources={sources}
          />
        );
      }

      default:
        return null;
    }
  };

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "instant" : "smooth",
    });
  };

  return (

    <div className="developer-research">
      <div className="research-container">

        {/* Back navigation */}

        <Link
          to="/#journey"
          className="research-back-link"
        >
          <ArrowLeft size={18} aria-hidden="true" />

          Back to my journey
        </Link>

        {/* Article header */}

        <header className="research-header">
          <span className="research-eyebrow">
            Research & Personal Reflection
          </span>

          <h1>{title}</h1>

          <p className="research-subtitle">
            {subtitle}
          </p>

          <div className="research-meta">
            <span>
              <UserRound size={16} aria-hidden="true" />

              {author}
            </span>

            <span>
              <CalendarDays
                size={16}
                aria-hidden="true"
              />

              <time dateTime={publishedDate}>
                {formattedDate}
              </time>
            </span>

            <span>
              <BookOpen size={16} aria-hidden="true" />

              {sections.length} sections
            </span>
          </div>
        </header>

        {/* Research overview */}

        <div className="research-overview">
          <div className="research-overview-item">
            <strong>{timeline.length}</strong>

            <span>Historical periods</span>
          </div>

          <div className="research-overview-item">
            <strong>{charts.length}</strong>

            <span>Interactive charts</span>
          </div>

          <div className="research-overview-item">
            <strong>{sources.length}</strong>

            <span>Research sources</span>
          </div>
        </div>

        {/* Table of contents */}

        <nav
          className="research-contents"
          aria-label="Article contents"
        >
          <h2>In this article</h2>

          <ol className="research-contents-list">
            {sections.map((section) => (
              <li key={section.id}>
                <Link to={`#${section.id}`}>
  <span className="research-contents-number">
    {section.number}
  </span>

  <span>{section.title}</span>
</Link>
              </li>
            ))}

            <li>
            <Link to="#research-references">
  <BookOpen size={16} aria-hidden="true" />

  <span>Sources & References</span>
</Link>
            </li>
          </ol>
        </nav>

        {/* Article content */}

        <article className="research-article">
          {sections.map((section) => (
            <section
              className="research-section"
              id={section.id}
              key={section.id}
              aria-labelledby={`${section.id}-title`}
            >
              <header className="research-section-header">
                <span className="research-section-number">
                  {section.number}
                </span>

                <h2 id={`${section.id}-title`}>
                  {section.title}
                </h2>

                {section.subtitle && (
                  <p className="research-section-subtitle">
                    {section.subtitle}
                  </p>
                )}
              </header>

              <div className="research-section-content">
                {section.blocks.map((block, index) =>
                  renderBlock(
                    block,
                    `${section.id}-${index}`
                  )
                )}
              </div>
            </section>
          ))}
        </article>

        {/* References */}

        <ResearchReferences sources={sources} />

        {/* Footer navigation */}

        <footer className="research-footer">
          <div className="research-footer-message">
            <span>Thank you for reading</span>

            <h2>
              My developer journey continues.
            </h2>

            <p>
              I continue to explore technology and
              develop my skills through research
              and practical projects.
            </p>
          </div>

          <div className="research-footer-actions">
            <Link
              to="/#research"
              className="research-footer-link"
            >
              <ArrowLeft
                size={18}
                aria-hidden="true"
              />

              Back to my journey
            </Link>

            <button
              type="button"
              className="research-top-button"
              onClick={scrollToTop}
            >
              <ArrowUp
                size={18}
                aria-hidden="true"
              />

              Back to top
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
