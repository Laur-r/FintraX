import React from 'react';
import botImage from '../../assets/botlogin.png';
import logo from '../../assets/logo.png';

const BrandSection = () => {
  return (
    <section className="brand-section" role="banner" aria-label="Sección de marca FintraX">
      <div className="brand-overlay" aria-hidden="true"></div>
      
      <div className="brand-content">
        <header className="logo-container">
          {/* Perceptible: texto alternativo descriptivo */}
          <img 
            src={logo} 
            alt="Logo oficial de FintraX, plataforma de educación financiera" 
            className="brand-logo" 
          />
          {/* Robusta: encabezado semántico */}
          <h1 className="sr-only">Bienvenida a FintraX</h1>
        </header>

        <figure className="bot-container">
          <img 
            src={botImage} 
            alt="Ilustración del asistente virtual de FintraX" 
            className="bot-img" 
          />
          <figcaption className="sr-only">Asistente virtual de ayuda</figcaption>
        </figure>
      </div>
    </section>
  );
};

export default BrandSection;
