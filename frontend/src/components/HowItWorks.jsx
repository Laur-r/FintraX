import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectCoverflow } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";
import "../styles/HowItWorks.css";

export default function HowItWorks() {
  const steps = [
    {
      title: "Registro y Login",
      description: "Crea tu cuenta y accede a Fintrax en segundos, de forma segura.",
      videoUrl: "https://www.youtube.com/embed/TU_VIDEO1"
    },
    {
      title: "Gestión de Finanzas",
      description: "Agrega ingresos y gastos, clasifícalos y controla tus finanzas.",
      videoUrl: "https://www.youtube.com/embed/TU_VIDEO2"
    },
    {
      title: "Metas y Dashboard",
      description: "Crea metas, observa tu progreso y toma decisiones inteligentes.",
      videoUrl: "https://www.youtube.com/embed/TU_VIDEO3"
    },
    {
      title: "ChatBot IA y Gamificación",
      description: "Interactúa con nuestro asistente y diviértete con retos y logros.",
      videoUrl: "https://www.youtube.com/embed/TU_VIDEO4"
    }
  ];

  return (
    <section 
      id="how-it-works" 
      className="how-it-works"
      aria-labelledby="how-title"
      role="region"
    >
      <div className="how-header">
        <h2 id="how-title">¿Cómo funciona?</h2>
        <p>
          Aprende a usar Fintrax de manera rápida con estos videos explicativos.
        </p>
      </div>

      {/* Texto solo visible para lectores de pantalla */}
      <p className="sr-only">
        Usa las flechas o el mouse para desplazarte entre los pasos del tutorial interactivo.
      </p>

      <Swiper
        role="group"
        aria-roledescription="Carrusel de pasos explicativos"
        aria-label="Tutorial de uso de Fintrax"
        effect="coverflow"
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={3}
        spaceBetween={40}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000 }}
        coverflowEffect={{
          rotate: 0,
          stretch: 0,
          depth: 200,
          modifier: 1,
          scale: 0.85,
          slideShadows: false
        }}
        modules={[Navigation, Pagination, Autoplay, EffectCoverflow]}
        className="how-carousel"
      >
        {steps.map((step, index) => (
          <SwiperSlide 
            key={index}
            role="group"
            aria-roledescription={`Paso ${index + 1} de ${steps.length}`}
            aria-label={step.title}
          >
            <article className="video-item">
              <iframe
                src={step.videoUrl}
                title={`Video: ${step.title}`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                aria-describedby={`desc-${index}`}
              ></iframe>
              <h3 id={`title-${index}`}>{step.title}</h3>
              <p id={`desc-${index}`}>{step.description}</p>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
