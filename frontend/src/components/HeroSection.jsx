import "../styles/HeroSection.css";
import Button from "./Button";

export default function Hero() {
  return (
    <section 
      className="hero" 
      aria-labelledby="hero-title" 
      role="region"
    >
      <div className="hero-text">
        <h1 id="hero-title">FintraX, tu asistente financiero con IA.</h1>

        <p className="hero-subtitle">
          “De la complejidad a la calma: tus finanzas más claras que nunca con FintraX.”
        </p>

        <div className="hero-buttons">
          <Button
            text="Regístrate ahora"
            variant="primary"
            aria-label="Registrarse en FintraX"
          />
          <Button
            text="Descubrir FintraX"
            variant="secondary"
            aria-label="Descubrir más sobre FintraX"
          />
        </div>
      </div>

      <figure className="hero-image">
        <img
          src="/bot.png"
          alt="Ilustración del asistente virtual FintraX, un robot amigable que representa la inteligencia artificial del sistema."
          width="500"
          height="auto"
        />
        <figcaption className="visually-hidden">
          Asistente virtual de FintraX.
        </figcaption>
      </figure>
    </section>
  );
}