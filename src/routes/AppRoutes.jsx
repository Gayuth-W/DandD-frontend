import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "../pages/Landing";
import Game from "../pages/Game";
import Result from "../pages/Result";
import ProjectsPage from "../pages/admin/ProjectsPage";
import AdminRoute from "./AdminRoutes";
import AdminLogin from "../pages/admin/AdminLogin";
import TasksPage from "../pages/admin/TasksPage";
import UsersPage from "../pages/admin/UsersPage";

function AppRoutes(){
  return(
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing/>}/>
        <Route path="/game" element={<Game/>}/>
        <Route path="/result" element={<Result/>}/>
        <Route path="/admin/login" element={<AdminLogin/>}/>
        <Route
          path="/admin/projects"
          element={
          <AdminRoute>
            <ProjectsPage />
            <TasksPage />
            <UsersPage />
          </AdminRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes;