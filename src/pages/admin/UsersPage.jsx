import { useEffect, useState } from "react";
import { fetchUsers } from "../../api/Users";
import "./UsersPage.css";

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
    <div className="users-page">
      <div className="users-container">
        <h2 className="users-header">Users</h2>

        {error && <p className="error-message">{error}</p>}

        <div className="table-wrapper">
          <table className="users-table">
            <thead>
              <tr>
                <th className="table-header">ID</th>
                <th className="table-header">Email</th>
                <th className="table-header">Project ID</th>
                <th className="table-header">Total Score</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="table-cell table-cell-id">{u.id}</td>
                  <td className="table-cell">{u.email}</td>
                  <td className="table-cell">{u.project_id}</td>
                  <td className="table-cell">{u.t_score}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default UsersPage;