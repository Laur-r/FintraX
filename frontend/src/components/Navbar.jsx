import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Navbar.css";
import "../styles/Responsive.css";
import logo from "../assets/logo.png";
import Button from "./Button";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar-header">
      {/* Navegación principal */}
      <nav className="navbar" role="navigation" aria-label="Barra de navegación principal">
        {/* Logo con texto alternativo descriptivo */}
        <div className="logo">
          <img src={logo} alt="Logo de FintraX, plataforma de educación financiera" />
        </div>

        {/* Botón hamburguesa accesible */}
        <button
          className={`menu-toggle ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Lista de enlaces */}
        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li><Link to="/">Inicio</Link></li>
          <li><a href="#">¿Por qué FintraX?</a></li>
          <li><a href="#">¿Cómo funciona?</a></li>
          <li><a href="#">Ayuda</a></li>

          {/* Botones en móvil */}
          <div className="nav-buttons mobile-only">
            <Link to="/login">
              <Button text="Iniciar sesión" variant="secondary" />
            </Link>
            <Link to="/register">
              <Button text="Registrarse" variant="primary" />
            </Link>
          </div>
        </ul>

        {/* Botones en desktop */}
        <div className="nav-buttons desktop-only">
          <Link to="/login">
            <Button text="Iniciar sesión" variant="secondary" />
          </Link>
          <Link to="/register">
            <Button text="Registrarse" variant="primary" />
          </Link>
        </div>
      </nav>
    </header>
  );
}
