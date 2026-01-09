import { useEffect, useState } from "react";
import {
  fetchProjects,
  createProject,
  updateProject,
  deleteProject,
} from "../../api/Projects";
import "./ProjectsPage.css";

function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [newName, setNewName] = useState("");
  const [newText, setNewText] = useState(""); 
  const token = localStorage.getItem("admin_token");

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const data = await fetchProjects(token);
      setProjects(data);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleCreate = async () => {
    if (!newName) return;
    await createProject(newName, newText, token);
    setNewName("");
    setNewText("");
    loadProjects();
  };

  const handleUpdate = async (id, name) => {
    const updated = prompt("New project name:", name);
    if (!updated) return;
    await updateProject(id, updated, token);
    loadProjects();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this project?")) return;
    await deleteProject(id, token);
    loadProjects();
  };

  return (
    <div className="projects-page">
      <div className="projects-container">
        <div className="projects-header">
          <h1>Projects</h1>
          <p>Manage your D&D campaign projects</p>
        </div>

        <div className="create-project-card">
          <h2>Create New Project</h2>
          <div className="input-group">
            <input
              className="project-input"
              placeholder="Enter project name..."
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              // onKeyPress={(e) => e.key === 'Enter' && handleCreate()}
            />
            <input
              className="project-input"
              placeholder="Enter project text"
              value={newText}
              onChange={(e) => setNewText(e.target.value)}
              // onKeyPress={(e) => e.key === 'Enter' && handleCreate()}
            />            
            <button onClick={handleCreate} className="btn btn-primary">
              Add Project
            </button>
          </div>
        </div>

        <div className="projects-list">
          {projects.length === 0 ? (
            <div className="empty-state">
              <svg className="empty-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p className="empty-title">No projects yet</p>
              <p className="empty-subtitle">Create your first project to get started</p>
            </div>
          ) : (
            // projects.map((p) => (
            //   <div key={p.id} className="project-card">
            //     <div className="project-info">
            //       <div className="project-icon">
            //         {/* {p.name.charAt(0).toUpperCase()} */}
            //       </div>
            //       <div className="project-details">
            //         <h3>{p.name}</h3>
            //         <p>{p.text}</p>
            //         <p>Project ID: {p.id}</p>
            //       </div>
            //     </div>
                
            //     <div className="project-actions">
            //       <button
            //         onClick={() => handleDelete(p.id)}
            //         className="btn btn-delete"
            //       >
            //         Delete
            //       </button>
            //     </div>
            //   </div>
            // ))

<div className="projects-grid">
  {projects.map((p) => (
    <div key={p.id} className="project-card">
      <div className="project-header">
        <h3 className="project-title">{p.name}</h3>
        <span className="project-id">#{p.id}</span>
      </div>

      {p.text && (
        <p className="project-description">
          {p.text}
        </p>
      )}

      <div className="project-actions">
        <button
          className="btn btn-delete"
          onClick={() => handleDelete(p.id)}
        >
          Delete
        </button>
      </div>
    </div>
  ))}
</div>

          )}
        </div>
      </div>
    </div>
  );
}

export default ProjectsPage;