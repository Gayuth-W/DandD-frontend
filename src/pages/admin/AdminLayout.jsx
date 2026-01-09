import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import './scrollbar.css';

const SIDEBAR_WIDTH = 240;

function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  const linkStyle = (path) => ({
    padding: "12px 16px",
    display: "block",
    color: location.pathname === path ? "#fff" : "#d1d5db",
    background: location.pathname === path ? "#2563eb" : "transparent",
    textDecoration: "none",
    borderRadius: "6px",
    marginBottom: "6px",
    transition: "background 0.2s",
    cursor: "pointer",
  });

  const handleLogout = () => {
    // Clear the admin token from localStorage
    localStorage.removeItem("admin_token");
    
    // Optionally clear any other stored data
    // localStorage.clear(); // Use this if you want to clear everything
    
    // Navigate to login page
    navigate("/admin/login");
  };

  return (
    <>
      {/* FIXED SIDE PANEL */}
      <aside
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: SIDEBAR_WIDTH,
          height: "100vh",
          background: "#0f172a",
          color: "#fff",
          padding: "20px",
          boxSizing: "border-box",
          overflowY: "auto",
        }}
      >
        <h2 style={{ marginBottom: "20px" }}>Admin</h2>

        <nav>
          <Link to="/admin/projects" style={linkStyle("/admin/projects")}>
            📁 Projects
          </Link>
          <Link to="/admin/tasks" style={linkStyle("/admin/tasks")}>
            📝 Tasks
          </Link>
          <Link to="/admin/users" style={linkStyle("/admin/users")}>
            👤 Users
          </Link>
          <button 
            onClick={handleLogout} 
            style={{
              ...linkStyle("/admin/login"),
              width: "100%",
              textAlign: "cenerter",
              border: "none",
              fontFamily: "inherit",
              fontSize: "inherit",
              paddingLeft: "5px" 
            }}
          >
                 Logout
          </button>
        </nav>
      </aside>

      {/* SCROLLABLE CONTENT */}
      <main
        style={{
          marginLeft: SIDEBAR_WIDTH,
          height: "100vh",
          padding: "24px",
          background: "#000000ff",
          overflowY: "auto",
          boxSizing: "border-box",
        }}
      >
        <Outlet />
      </main>
    </>
  );
}

export default AdminLayout;