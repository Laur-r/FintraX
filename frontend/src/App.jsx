import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import MenuPage from "./pages/MenuPage";
import GestionFinanciera from "./pages/GestionFinanciera"; // ✅ IMPORT
import Dashboard from './pages/Dashboard';
import ResetPassword from "./pages/ResetPassword";
import ForgotPassword from "./pages/ForgotPassword";
import "./App.css";
import "./styles/Responsive.css";

function App() {
  return (
    <Router>
      <Routes>
        {/* Landing */}
        <Route path="/" element={<Home />} />

        {/* Login */}
        <Route path="/login" element={<LoginPage />} />

        {/* Registro */}
        <Route path="/register" element={<RegisterPage />} />
 {/* Ruta para restablecer contraseña */}
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* Ruta para olvidar contraseña */}
        <Route path="/forgot-password" element={<ForgotPassword />} />
        {/* Menú */}
        <Route path="/menu" element={<MenuPage />} />
        
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Gestión Financiera */}
        <Route path="/gestion-financiera" element={<GestionFinanciera />} /> {/* ✅ NUEVA RUTA */}
      </Routes>
    </Router>
  );
}

export default App;
