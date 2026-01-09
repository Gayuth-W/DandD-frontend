import { useEffect, useState } from "react";
import { fetchUsers } from "../../api/Users";

function UsersPage() {
  const token = localStorage.getItem("admin_token");
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    try {
      const data = await fetchUsers(token);
      setUsers(data);
    } catch (err) {
      console.error(err);
      setError("Failed to load users");
    }
  }

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Users</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <table border="1" cellPadding="10" style={{ marginTop: "1rem" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Email</th>
            <th>Project ID</th>
            <th>Total Score</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.email}</td>
              <td>{u.project_id}</td>
              <td>{u.t_score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UsersPage;