import { useEffect, useState } from "react";
import { fetchTasks, createTask, updateTask, deleteTask } from "../../api/Tasks";
import "./TasksPage.css";

function TasksPage() {
  const token = localStorage.getItem("admin_token");
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({
    title: "",
    text: "",
    score: "",
    stage: "",
    keywords: "",
    project_id: "",
    is_default: false,
  });

  const [editingTask, setEditingTask] = useState(null);
  const [editData, setEditData] = useState({});

  // Load tasks on mount
  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const data = await fetchTasks(token);
      setTasks(data);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleCreate = async () => {
    if (!form.title || !form.text || !form.project_id) {
      alert("Missing required fields");
      return;
    }

    await createTask(
      {
        ...form,
        score: Number(form.score),
        stage: Number(form.stage),
        project_id: Number(form.project_id),
      },
      token
    );

    setForm({
      title: "",
      text: "",
      score: 0,
      stage: 1,
      keywords: "",
      project_id: "",
      is_default: false,
    });

    loadTasks();
  };

  const handleEditChange = (e) => {
    const { name, value, type, checked } = e.target;
    setEditData({
      ...editData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const submitEdit = async (taskId) => {
    const payload = {
      title: editData.title || undefined,
      text: editData.text || undefined,
      score: editData.score !== "" ? Number(editData.score) : undefined,
      stage: editData.stage !== "" ? Number(editData.stage) : undefined,
      keywords: editData.keywords || undefined,
      is_default: Boolean(editData.is_default),
    };

    console.log("Sending payload for PUT:", JSON.stringify(payload));
    console.log("PUT payload:", payload);

    try {
      await updateTask(taskId, payload, token);
      setEditingTask(null);
      loadTasks();
    } catch (err) {
      console.error(err);
      alert("Failed to update task: " + err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this task?")) return;
    await deleteTask(id, token);
    loadTasks();
  };

  return (
    <div className="tasks-page">
      <div className="tasks-container">
        <h2 className="tasks-header">Tasks</h2>

        <h3 className="section-title">Create Task</h3>
        <div className="task-form-grid">
          <input 
            name="title" 
            placeholder="Title" 
            value={form.title} 
            onChange={handleChange} 
            className="task-input" 
          />
          <textarea 
            name="text" 
            placeholder="Text" 
            value={form.text} 
            onChange={handleChange} 
            className="task-textarea" 
          />
          <input 
            name="score" 
            type="number" 
            placeholder="Score"
            value={form.score} 
            onChange={handleChange} 
            className="task-input" 
          />
          <input 
            name="stage" 
            type="number" 
            placeholder="Stage"
            value={form.stage} 
            onChange={handleChange} 
            className="task-input" 
          />
          <input 
            name="keywords" 
            placeholder="Keywords" 
            value={form.keywords} 
            onChange={handleChange} 
            className="task-input" 
          />
          <input 
            name="project_id" 
            type="number" 
            placeholder="Project ID" 
            value={form.project_id} 
            onChange={handleChange} 
            className="task-input" 
          />
          <label className="task-checkbox-label">
            <input 
              name="is_default" 
              type="checkbox" 
              checked={form.is_default} 
              onChange={handleChange} 
              className="task-checkbox" 
            />
            <span className="task-checkbox-text">Default</span>
          </label>
          <button onClick={handleCreate} className="btn-create-task">
            Create
          </button>
        </div>

        <hr className="tasks-divider" />

        <h3 className="section-title">Existing Tasks</h3>
        <ul className="tasks-list">
          {tasks.map((t) => (
            <li key={t.id} className="task-item">
              {editingTask === t.id ? (
                <div className="task-edit-form">
                  <input
                    name="title"
                    value={editData.title}
                    onChange={handleEditChange}
                    placeholder="Title"
                    className="task-edit-input"
                  />
                  <textarea
                    name="text"
                    value={editData.text}
                    onChange={handleEditChange}
                    placeholder="Text"
                    className="task-edit-textarea"
                  />
                  <input
                    name="score"
                    type="number"
                    value={editData.score}
                    onChange={handleEditChange}
                    placeholder="Score"
                    className="task-edit-input"
                  />
                  <input
                    name="stage"
                    type="number"
                    value={editData.stage}
                    onChange={handleEditChange}
                    placeholder="Stage"
                    className="task-edit-input"
                  />
                  <input
                    name="keywords"
                    value={editData.keywords}
                    onChange={handleEditChange}
                    placeholder="Keywords"
                    className="task-edit-input"
                  />
                  <label className="task-checkbox-label">
                    <input
                      name="is_default"
                      type="checkbox"
                      checked={editData.is_default}
                      onChange={handleEditChange}
                      className="task-checkbox"
                    />
                    <span className="task-checkbox-text">Default</span>
                  </label>
                  <div className="task-edit-actions">
                    <button onClick={() => submitEdit(t.id)} className="btn-save">
                      Save
                    </button>
                    <button onClick={() => setEditingTask(null)} className="btn-cancel">
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
<div className="task-view">
  <div className="task-details">
    <span className="task-title">{t.title}</span>
    
    {t.text && (
      <div className="task-text-content">
        {t.text}
      </div>
    )}
    
    <div className="task-meta">
      <div className="task-meta-item">
        <span className="task-meta-label">Stage</span>
        <span className="task-meta-value">{t.stage}</span>
      </div>
      <div className="task-meta-item">
        <span className="task-meta-label">Score</span>
        <span className="task-meta-value">{t.score}</span>
      </div>
      <div className="task-meta-item">
        <span className="task-meta-label">Status</span>
        {t.is_default ? (
          <span className="task-default-badge">Default</span>
        ) : (
          <span className="task-meta-value">Custom</span>
        )}
      </div>
    </div>
    
    {t.keywords && (
      <div className="task-keywords">
        {t.keywords.split(',').map((keyword, idx) => (
          <span key={idx} className="task-keyword-tag">
            {keyword.trim()}
          </span>
        ))}
      </div>
    )}
  </div>
  
  <button onClick={() => handleDelete(t.id)} className="btn-delete">
    Delete
  </button>
</div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default TasksPage;