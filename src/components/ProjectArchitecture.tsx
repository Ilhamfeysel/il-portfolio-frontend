import type {
    ProjectArchitectureData,
  } from "../types/project";
  import "./ProjectArchitecture.css";
  
  type ProjectArchitectureProps = {
    architecture: ProjectArchitectureData;
  };
  
  function ProjectArchitecture({
    architecture,
  }: ProjectArchitectureProps) {
    return (
      <figure className="architecture-diagram">
        <div className="architecture-user">
          Application User
        </div>
  
        <div
          className="architecture-connector"
          aria-hidden="true"
        />
  
        <div className="architecture-node architecture-frontend">
          <h3>{architecture.frontend.title}</h3>
  
          <p>
            {architecture.frontend.technologies.join(" · ")}
          </p>
        </div>
  
        <div className="architecture-connection">
          <span>REST API</span>
        </div>
  
        <div className="architecture-node architecture-backend">
          <h3>{architecture.backend.title}</h3>
  
          <p>
            {architecture.backend.technologies.join(" · ")}
          </p>
        </div>
  
        {architecture.services.length > 0 && (
          <>
            <div
              className="architecture-connector"
              aria-hidden="true"
            />
  
            <div className="architecture-services">
              {architecture.services.map((service) => (
                <div
                  key={service.title}
                  className="architecture-node architecture-service"
                >
                  <h3>{service.title}</h3>
  
                  <p>{service.technologies.join(" · ")}</p>
                </div>
              ))}
            </div>
          </>
        )}
  
        <figcaption>
          High-level system architecture
        </figcaption>
      </figure>
    );
  }
  
  export default ProjectArchitecture;