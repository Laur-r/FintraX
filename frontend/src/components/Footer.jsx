import React from "react";
import Logo from "../assets/logo.png";
import "../styles/Footer.css";

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-container">
        {/* Logo y tagline */}
        <div className="footer-logo">
          <img 
            src={Logo} 
            alt="Logotipo de FintraX" 
            width="120" 
            height="auto"
          />
          <p className="footer-tagline">
            Controla tus gastos, domina tus metas
          </p>
        </div>

        {/* Navegación secundaria con etiquetas semánticas */}
        <nav 
          className="footer-links" 
          aria-label="Enlaces del pie de página"
        >
          <ul>
            <li><a href="#" title="Leer la Política de Privacidad de FintraX">Política de Privacidad</a></li>
            <li><a href="#" title="Ver los Términos y Condiciones de FintraX">Términos y Condiciones</a></li>
            <li><a href="#" title="Ponerse en contacto con FintraX">Contacto</a></li>
          </ul>
        </nav>
      </div>

      {/* Información de derechos de autor */}
      <div className="footer-copy" aria-label="Derechos de autor">
        © 2025 <strong>FintraX</strong>. Todos los derechos reservados.
      </div>
    </footer>
  );
}
