import { useEffect, useState } from "react";
import {
  fetchProjects,
  createProject,
  updateProject,
  deleteProject,
} from "../../api/Projects";

function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [newName, setNewName] = useState("");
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
    await createProject(newName, token);
    setNewName("");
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
    <div style={{ padding: "2rem" }}>
      <h2>Projects</h2>

      <div>
        <input
          placeholder="New project name"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />
        <button onClick={handleCreate}>Add</button>
      </div>

      <ul>
        {projects.map((p) => (
          <li key={p.id}>
            {p.name}
            <button onClick={() => handleUpdate(p.id, p.name)}>Edit</button>
            <button onClick={() => handleDelete(p.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProjectsPage;