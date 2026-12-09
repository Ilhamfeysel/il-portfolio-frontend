
import { useState } from "react";
import type {
  ArchitectureLayer,
  ProjectTechnicalDetails,
} from "../types/project";
import "./TechnicalDeepDive.css";
import ComponentArchitecture from "./ComponentArchitecture";

type TechnicalDeepDiveProps = {
  details: ProjectTechnicalDetails;
};

const layerLabels: Record<ArchitectureLayer, string> = {
  frontend: "Frontend",
  controller: "Controller",
  service: "Service",
  storage: "Storage",
  dto: "Data Transfer Object",
  security: "Resource Protection",
  exception: "Exception Handling",
  external: "External Integration",
  configuration: "Configuration",
};

function TechnicalDeepDive({
  details,
}: TechnicalDeepDiveProps) {
  const [activeFeatureId, setActiveFeatureId] = useState(
    details.features[0]?.id ?? ""
  );

  const activeFeature =
    details.features.find(
      (feature) => feature.id === activeFeatureId
    ) ?? details.features[0];

  if (!activeFeature) return null;

  const componentMap = new Map(
    activeFeature.components.map((component) => [
      component.id,
      component,
    ])
  );

  const getComponentName = (id: string) =>
    componentMap.get(id)?.name ?? id;

  return (
    <div className="technical-deep-dive">
      <header className="deep-dive-header">
        <span className="deep-dive-label">
          TECHNICAL DEEP DIVE
        </span>

        <h3>Behind the Application</h3>

        <p>{details.introduction}</p>
      </header>

      {/* Feature selection */}
      <div
        className="deep-dive-feature-selector"
        role="group"
        aria-label="Select technical feature"
      >
        {details.features.map((feature) => (
          <button
            key={feature.id}
            type="button"
            className={`deep-dive-feature-button ${
              activeFeature.id === feature.id
                ? "is-active"
                : ""
            }`}
            aria-pressed={activeFeature.id === feature.id}
            onClick={() => setActiveFeatureId(feature.id)}
          >
            {feature.title}
          </button>
        ))}
      </div>

      <div
        className="deep-dive-feature-content"
        key={activeFeature.id}
      >
        <div className="deep-dive-feature-intro">
          <h3>{activeFeature.title}</h3>
          <p>{activeFeature.description}</p>
        </div>

{/* Component architecture */}
<details className="deep-dive-section">
  <summary>
    <span>Component Architecture</span>

    <span className="deep-dive-count">
      {activeFeature.components.length}
    </span>
  </summary>

  <div className="deep-dive-section-body">
    <ComponentArchitecture
      key={activeFeature.id}
      feature={activeFeature}
    />
  </div>
</details>


        {/* Component responsibilities */}
        <details className="deep-dive-section">
    
          <summary>
            <span>Component Responsibilities</span>

            <span className="deep-dive-count">
              {activeFeature.components.length}
            </span>
          </summary>

          <div className="deep-dive-section-body">
            <p className="deep-dive-description">
              Explore the responsibilities, design reasoning
              and dependencies of each architectural component.
            </p>

            <div className="deep-dive-components">
              {activeFeature.components.map((component) => {
                const outgoingConnections =
                  activeFeature.connections.filter(
                    (connection) =>
                      connection.from === component.id
                  );

                const incomingConnections =
                  activeFeature.connections.filter(
                    (connection) =>
                      connection.to === component.id
                  );

                return (
                  <details
                    key={component.id}
                    className="deep-dive-component"
                  >
                    <summary>
                      <div className="deep-dive-component-heading">
                        <span
                          className={`deep-dive-layer layer-${component.layer}`}
                        >
                          {layerLabels[component.layer]}
                        </span>

                        <span className="deep-dive-component-name">
                          {component.name}
                        </span>
                      </div>
                    </summary>

                    <div className="deep-dive-component-body">
                      <h4>Responsibility</h4>
                      <p>{component.responsibility}</p>

                      <h4>Why this component exists</h4>
                      <p>{component.reasoning}</p>

                      {outgoingConnections.length > 0 && (
                        <>
                          <h4>Outgoing connections</h4>

                          <div className="deep-dive-connections">
                            {outgoingConnections.map(
                              (connection) => (
                                <div
                                  key={`${connection.from}-${connection.to}`}
                                  className="deep-dive-connection"
                                >
                                  <strong>
                                    →{" "}
                                    {getComponentName(
                                      connection.to
                                    )}
                                  </strong>

                                  <p>
                                    {connection.description}
                                  </p>
                                </div>
                              )
                            )}
                          </div>
                        </>
                      )}

                      {incomingConnections.length > 0 && (
                        <>
                          <h4>Incoming connections</h4>

                          <div className="deep-dive-connections">
                            {incomingConnections.map(
                              (connection) => (
                                <div
                                  key={`${connection.from}-${connection.to}`}
                                  className="deep-dive-connection"
                                >
                                  <strong>
                                    ←{" "}
                                    {getComponentName(
                                      connection.from
                                    )}
                                  </strong>

                                  <p>
                                    {connection.description}
                                  </p>
                                </div>
                              )
                            )}
                          </div>
                        </>
                      )}

                      <h4>Technical concepts</h4>

                      <div className="deep-dive-technologies">
                        {component.technologies.map(
                          (technology) => (
                            <span key={technology}>
                              {technology}
                            </span>
                          )
                        )}
                      </div>
                    </div>
                  </details>
                );
              })}
            </div>
          </div>
        </details>

        {/* Application workflows */}
        <details className="deep-dive-section">
          <summary>
            <span>Application Workflows</span>

            <span className="deep-dive-count">
              {activeFeature.workflows.length}
            </span>
          </summary>

          <div className="deep-dive-section-body">
            {activeFeature.workflows.map((workflow) => (
              <article
                key={workflow.id}
                className="deep-dive-workflow"
              >
                <h4>{workflow.title}</h4>
                <p>{workflow.description}</p>

                <ol className="deep-dive-workflow-steps">
                  {workflow.steps.map((step, index) => (
                    <li
                      key={step.id}
                      className="deep-dive-workflow-step"
                    >
                      <span className="deep-dive-step-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <div className="deep-dive-step-content">
                        <h5>{step.title}</h5>
                        <p>{step.description}</p>

                        <div className="deep-dive-technologies">
                          {step.componentIds.map((id) => (
                            <span key={id}>
                              {getComponentName(id)}
                            </span>
                          ))}
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
        </details>

        {/* Engineering decisions */}
        <details className="deep-dive-section">
          <summary>
            <span>Engineering Decisions & Trade-offs</span>

            <span className="deep-dive-count">
              {activeFeature.decisions.length}
            </span>
          </summary>

          <div className="deep-dive-section-body">
            <div className="deep-dive-decisions">
              {activeFeature.decisions.map((decision) => (
                <article
                  key={decision.title}
                  className="deep-dive-decision"
                >
                  <h4>{decision.title}</h4>

                  <h5>Context</h5>
                  <p>{decision.context}</p>

                  <h5>Decision</h5>
                  <p>{decision.decision}</p>

                  <h5>Reasoning</h5>
                  <p>{decision.reasoning}</p>

                  <div className="deep-dive-tradeoffs">
                    <div className="deep-dive-benefits">
                      <h5>Benefits</h5>

                      <ul>
                        {decision.benefits.map((benefit) => (
                          <li key={benefit}>{benefit}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="deep-dive-limitations">
                      <h5>Trade-offs</h5>

                      <ul>
                        {decision.tradeOffs.map((tradeOff) => (
                          <li key={tradeOff}>{tradeOff}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {decision.alternative && (
                    <div className="deep-dive-alternative">
                      <h5>Possible alternative</h5>
                      <p>{decision.alternative}</p>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </details>

        {/* Future improvements */}
        <details className="deep-dive-section">
          <summary>
            <span>Limitations & Future Improvements</span>

            <span className="deep-dive-count">
              {activeFeature.improvements.length}
            </span>
          </summary>

          <div className="deep-dive-section-body">
            <div className="deep-dive-improvements">
              {activeFeature.improvements.map(
                (improvement) => (
                  <article
                    key={improvement.title}
                    className="deep-dive-improvement"
                  >
                    <h4>{improvement.title}</h4>

                    <h5>Current limitation</h5>
                    <p>{improvement.limitation}</p>

                    <h5>Proposed improvement</h5>
                    <p>{improvement.proposedSolution}</p>
                  </article>
                )
              )}
            </div>
          </div>
        </details>
      </div>
    </div>
  );
}

export default TechnicalDeepDive;
