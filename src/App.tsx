import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import StudentDashboard from "./pages/StudentDashboard";
import CaretakerDashboard from "./pages/CaretakerDashboard";
import WardenDashboard from "./pages/WardenDashboard";
import PrincipalDashboard from "./pages/PrincipalDashboard";

export default function App() {
  return (
    <Routes>

      <Route path="/caretaker" element={<CaretakerDashboard/>}/>
      <Route path="/" element={<Login />} />

      <Route path="/student" element={<StudentDashboard />} />

      <Route path="/warden" element={<WardenDashboard />} />

      <Route path="/principal" element={<PrincipalDashboard />} />

    </Routes>
  );
}
