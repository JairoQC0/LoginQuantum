import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import SeleccionRol from "./pages/SeleccionRol";
import CodigoProfesor from "./pages/CodigoProfesor";

// Nuevas páginas por rol
import AdminPage from "./pages/AdminPage";
import ProfesorPage from "./pages/ProfesorPage";
import AlumnoPage from "./pages/AlumnoPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/seleccion-rol" element={<SeleccionRol />} />
        <Route path="/codigo-profesor" element={<CodigoProfesor />} />
        <Route path="/admin/dashboard" element={<AdminPage />} />
        <Route path="/profesor/dashboard" element={<ProfesorPage />} />
        <Route path="/alumno/dashboard" element={<AlumnoPage />} />
      </Routes>
    </Router>
  );
}

export default App;
