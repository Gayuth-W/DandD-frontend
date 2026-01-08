import { useEffect, useState } from "react";
import { fetchTasks, createTask, updateTask, deleteTask } from "../../api/Tasks";

function TasksPage() {
  const token = localStorage.getItem("admin_token");
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({
    title: "",
    text: "",
    score: 0,
    stage: 1,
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

  const startEdit = (task) => {
    setEditingTask(task.id);
    setEditData({
      title: task.title,
      text: task.text,
      score: task.score,
      stage: task.stage,
      keywords: task.keywords || "",
      is_default: task.is_default || false,
    });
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
    <div style={{ padding: "2rem" }}>
      <h2>Tasks</h2>

      <h3>Create Task</h3>
      <input name="title" placeholder="Title" value={form.title} onChange={handleChange} />
      <textarea name="text" placeholder="Text" value={form.text} onChange={handleChange} />
      <input name="score" type="number" value={form.score} onChange={handleChange} />
      <input name="stage" type="number" value={form.stage} onChange={handleChange} />
      <input name="keywords" placeholder="Keywords" value={form.keywords} onChange={handleChange} />
      <input name="project_id" type="number" placeholder="Project ID" value={form.project_id} onChange={handleChange} />
      <label>
        Default
        <input name="is_default" type="checkbox" checked={form.is_default} onChange={handleChange} />
      </label>
      <button onClick={handleCreate}>Create</button>

      <hr />

      <h3>Existing Tasks</h3>
      <ul>
        {tasks.map((t) => (
          <li key={t.id} style={{ marginBottom: "1rem" }}>
            {editingTask === t.id ? (
              <div style={{ border: "1px solid gray", padding: "0.5rem" }}>
                <input
                  name="title"
                  value={editData.title}
                  onChange={handleEditChange}
                  placeholder="Title"
                />
                <textarea
                  name="text"
                  value={editData.text}
                  onChange={handleEditChange}
                  placeholder="Text"
                />
                <input
                  name="score"
                  type="number"
                  value={editData.score}
                  onChange={handleEditChange}
                  placeholder="Score"
                />
                <input
                  name="stage"
                  type="number"
                  value={editData.stage}
                  onChange={handleEditChange}
                  placeholder="Stage"
                />
                <input
                  name="keywords"
                  value={editData.keywords}
                  onChange={handleEditChange}
                  placeholder="Keywords"
                />
                <label>
                  Default
                  <input
                    name="is_default"
                    type="checkbox"
                    checked={editData.is_default}
                    onChange={handleEditChange}
                  />
                </label>
                <button onClick={() => submitEdit(t.id)}>Save</button>
                <button onClick={() => setEditingTask(null)}>Cancel</button>
              </div>
            ) : (
              <div>
                <b>{t.title}</b> - Stage: {t.stage} - Score: {t.score} - Text: {t.text} - Keywords: {t.keywords} - Default: {t.is_default ? "Yes" : "No"}
                <button onClick={() => startEdit(t)}>Edit</button>
                <button onClick={() => handleDelete(t.id)}>Delete</button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TasksPage;
