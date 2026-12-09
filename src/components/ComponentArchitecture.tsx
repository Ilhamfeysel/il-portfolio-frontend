
import { useState } from "react";
import type {
  ArchitectureLayer,
  TechnicalFeature,
} from "../types/project";
import "./ComponentArchitecture.css";

interface ComponentArchitectureProps {
  feature: TechnicalFeature;
}

const layerLabels: Record<ArchitectureLayer, string> = {
  frontend: "Frontend",
  controller: "Controllers",
  service: "Services",
  storage: "Storage",
  dto: "Data Transfer Objects",
  security: "Resource Protection",
  exception: "Exception Handling",
  external: "External Integrations",
  configuration: "Configuration",
};

const layerOrder: ArchitectureLayer[] = [
  "frontend",
  "controller",
  "service",
  "security",
  "storage",
  "external",
  "configuration",
  "dto",
  "exception",
];

const ComponentArchitecture = ({
  feature,
}: ComponentArchitectureProps) => {
  const [selectedId, setSelectedId] = useState<string | null>(
    null
  );

  const selectedComponent = feature.components.find(
    (component) => component.id === selectedId
  );

  const outgoingConnections = feature.connections.filter(
    (connection) => connection.from === selectedId
  );

  const incomingConnections = feature.connections.filter(
    (connection) => connection.to === selectedId
  );

  const connectedIds = new Set([
    ...outgoingConnections.map((connection) => connection.to),
    ...incomingConnections.map((connection) => connection.from),
  ]);

  const getComponentName = (id: string) =>
    feature.components.find((component) => component.id === id)
      ?.name ?? id;

  return (
    <div className="component-architecture">
      <div className="component-architecture-header">
        <p>
          Select a component to explore its architectural
          relationships and communication with other parts
          of the application.
        </p>

        {selectedId && (
          <button
            type="button"
            className="architecture-reset"
            onClick={() => setSelectedId(null)}
          >
            Reset selection
          </button>
        )}
      </div>

      <div className="architecture-layer-map">
        {layerOrder.map((layer) => {
          const components = feature.components.filter(
            (component) => component.layer === layer
          );

          if (components.length === 0) {
            return null;
          }

          return (
            <div className="architecture-layer-row" key={layer}>
              <span className="architecture-layer-label">
                {layerLabels[layer]}
              </span>

              <div className="architecture-layer-nodes">
                {components.map((component) => {
                  const isSelected =
                    selectedId === component.id;

                  const isConnected = connectedIds.has(
                    component.id
                  );

                  const isDimmed =
                    selectedId !== null &&
                    !isSelected &&
                    !isConnected;

                  return (
                    <button
                      key={component.id}
                      type="button"
                      aria-pressed={isSelected}
                      className={[
                        "architecture-component-node",
                        `layer-${component.layer}`,
                        isSelected ? "is-selected" : "",
                        isConnected ? "is-connected" : "",
                        isDimmed ? "is-dimmed" : "",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                      onClick={() =>
                        setSelectedId(
                          isSelected ? null : component.id
                        )
                      }
                    >
                      {component.name}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {selectedComponent && (
        <div className="architecture-selection">
          <div className="architecture-selection-header">
            <span
              className={`deep-dive-layer layer-${selectedComponent.layer}`}
            >
              {layerLabels[selectedComponent.layer]}
            </span>

            <h4>{selectedComponent.name}</h4>

            <p>{selectedComponent.responsibility}</p>
          </div>

          {incomingConnections.length > 0 && (
            <div className="architecture-relationship-group">
              <h5>Incoming relationships</h5>

              {incomingConnections.map((connection) => (
                <div
                  className="architecture-relationship"
                  key={`${connection.from}-${connection.to}`}
                >
                  <div className="architecture-relationship-path">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedId(connection.from)
                      }
                    >
                      {getComponentName(connection.from)}
                    </button>

                    <span aria-label="connects to">→</span>

                    <strong>{selectedComponent.name}</strong>
                  </div>

                  <p>{connection.description}</p>
                </div>
              ))}
            </div>
          )}

          {outgoingConnections.length > 0 && (
            <div className="architecture-relationship-group">
              <h5>Outgoing relationships</h5>

              {outgoingConnections.map((connection) => (
                <div
                  className="architecture-relationship"
                  key={`${connection.from}-${connection.to}`}
                >
                  <div className="architecture-relationship-path">
                    <strong>{selectedComponent.name}</strong>

                    <span aria-label="connects to">→</span>

                    <button
                      type="button"
                      onClick={() =>
                        setSelectedId(connection.to)
                      }
                    >
                      {getComponentName(connection.to)}
                    </button>
                  </div>

                  <p>{connection.description}</p>
                </div>
              ))}
            </div>
          )}

          {incomingConnections.length === 0 &&
            outgoingConnections.length === 0 && (
              <p>
                No direct relationships have been documented
                for this component.
              </p>
            )}
        </div>
      )}

      <div className="architecture-map-legend">
        <span>
          <i className="legend-selected" />
          Selected component
        </span>

        <span>
          <i className="legend-connected" />
          Connected component
        </span>
      </div>

      <p className="architecture-map-note">
        Relationships represent documented architectural
        connections, including dependencies, data contracts
        and exception handling. They do not necessarily
        represent execution order.
      </p>
    </div>
  );
};

export default ComponentArchitecture;
