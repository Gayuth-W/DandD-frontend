import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "../pages/Landing";
import Game from "../pages/Game";
import Result from "../pages/Result";
import AdminLogin from "../pages/admin/AdminLogin";

import AdminRoute from "./AdminRoutes";
import AdminLayout from "../pages/admin/AdminLayout";
import ProjectsPage from "../pages/admin/ProjectsPage";
import TasksPage from "../pages/admin/TasksPage";
import UsersPage from "../pages/admin/UsersPage";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/" element={<Landing />} />
        <Route path="/game" element={<Game />} />
        <Route path="/result" element={<Result />} />
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Protected Admin */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminLayout />
            </AdminRoute>
          }
        >
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="tasks" element={<TasksPage />} />
          <Route path="users" element={<UsersPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;