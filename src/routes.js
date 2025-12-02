import { Routes, Route } from "react-router-dom";
import Main from "./pages/Main";
import Tasks from "./pages/Tasks";

function MainRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Main />} />
      <Route path="/tasks/:id" element={<Tasks />} />
    </Routes>
  );
}

export default MainRoutes;
