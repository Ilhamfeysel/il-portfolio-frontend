import type {
    ResearchTimelineItem,
    ResearchSource,
  } from "../../types/research";
  
  import "./ResearchTimeline.css";
  
  interface ResearchTimelineProps {
    items: ResearchTimelineItem[];
    sources: ResearchSource[];
  }
  
  export default function ResearchTimeline({
    items,
    sources,
  }: ResearchTimelineProps) {
    return (
      <div className="research-timeline">
        {items.map((item) => (
          <article
            className="research-timeline-item"
            key={item.period}
          >
            <span
              className="research-timeline-dot"
              aria-hidden="true"
            />
  
            <div className="research-timeline-content">
              <span className="research-timeline-period">
                {item.period}
              </span>
  
              <h3>{item.title}</h3>
  
              <p>{item.description}</p>
  
              <div className="research-timeline-technologies">
                {item.technologies.map((technology) => (
                  <span
                    className="research-timeline-technology"
                    key={technology}
                  >
                    {technology}
                  </span>
                ))}
              </div>
  
              {item.sourceIds.length > 0 && (
                <div className="research-timeline-sources">
                  <span>Sources:</span>
  
                  {item.sourceIds.map((sourceId) => {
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
                      >
                        [{sourceIndex + 1}]
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    );
  }
  