
function ProjectCard(props) {
    const project = props.project;
  
    return (
      <article className="project-card">
        <div className="project-info">
          <div>
            <h3>{project.name}</h3>
            <p>{project.status}</p>
          </div>
  
          <span className="project-percentage">
            {project.progress}%
          </span>
        </div>
  
        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${project.progress}%` }}
          />
        </div>
      </article>
    );
  }
  
  export default ProjectCard;