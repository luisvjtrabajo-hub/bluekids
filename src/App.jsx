import logo from "../LogoSinFondo.png";
import heroVideoMov from "../sinFondo.mov";
import heroVideoWebm from "../sinfondo.webm";

const services = [
  {
    title: "Limpiezas Suaves",
    description:
      "Prevencion, limpieza y revisiones con un enfoque amable para que cada visita se sienta tranquila.",
    accent: "blue",
  },
  {
    title: "Ortodoncia Divertida",
    description:
      "Opciones modernas para acompanar el crecimiento dental de ninos y adolescentes con confianza.",
    accent: "red",
  },
  {
    title: "Cuidado de Emergencia",
    description:
      "Atencion oportuna cuando ocurre un accidente o dolor repentino, con calma y seguimiento cercano.",
    accent: "yellow",
  },
];

const playItems = [
  { title: "Sala de Juegos", tone: "blue", tilt: "-3deg" },
  { title: "Premios Gratis", tone: "red", tilt: "4deg" },
  { title: "Zona Smile", tone: "yellow", tilt: "-5deg" },
  { title: "Netflix & Chill", tone: "deep-blue", tilt: "3deg" },
];

const testimonials = [
  {
    quote:
      "Mi hija antes se ponia nerviosa y ahora entra sonriendo. El trato del equipo hace toda la diferencia.",
    author: "Maria Rodriguez",
    detail: "Mama de Sofia, 6 anos",
  },
  {
    quote:
      "Nos explicaron cada paso con mucha paciencia. Se siente profesional, moderno y pensado para ninos.",
    author: "Juan Carlos Perez",
    detail: "Papa de Mateo, 13 anos",
  },
  {
    quote:
      "En una urgencia nos atendieron rapido y con mucha calidez. Salimos tranquilos y muy agradecidos.",
    author: "Elena Martinez",
    detail: "Mama de Lucas, 4 anos",
  },
];

const contactItems = [
  {
    label: "Direccion",
    value: "Barranco, Lima",
  },
  {
    label: "Telefono",
    value: "+51 933 050 183",
  },
  {
    label: "Horario",
    value: "Lunes a Viernes 9:00 - 18:00 | Sabados 10:00 - 14:00",
  },
];

const whatsappLink = "https://wa.me/51933050183";

function loopAtFourSeconds(event) {
  const video = event.currentTarget;

  if (video.currentTime >= 4) {
    video.currentTime = 0;
    const playback = video.play();

    if (playback && typeof playback.catch === "function") {
      playback.catch(() => {});
    }
  }
}

function App() {
  return (
    <div className="site-shell">
      <header className="topbar">
        <div className="container nav-row">
          <a className="brand" href="#inicio">
            <img className="brand-logo brand-logo-header" src={logo} alt="Blue Kids" />
            <span className="brand-text">Blue Kids</span>
          </a>

          <nav className="nav-links" aria-label="Principal">
            <a href="#servicios">Servicios</a>
            <a href="#nosotros">Nosotros</a>
            <a href="#testimonios">Testimonios</a>
            <a href="#kids-corner">Kids Corner</a>
          </nav>

          <a
            className="button button-primary button-small"
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
          >
            Reservar Cita
          </a>
        </div>
      </header>

      <main id="inicio">
        <section className="hero section-soft">
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">Odontologia Pediatrica Feliz</span>
              <h1>
                Sonrisas <span className="text-red">Brillantes</span> y
                Corazones <span className="text-yellow">Felices</span>
              </h1>
              <p>
                Creamos una experiencia dental cercana, moderna y tranquila
                para que los ninos se sientan seguros y los padres acompanados.
              </p>
              <div className="hero-actions">
                <a
                  className="button button-primary"
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                >
                  Reservar Cita
                </a>
                <a
                  className="button button-secondary"
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                >
                  Ver Tour
                </a>
              </div>
            </div>

            <div className="hero-visual" aria-hidden="true">
              <div className="visual-card">
                <div className="visual-frame">
                  <video
                    className="hero-video"
                    autoPlay
                    muted
                    playsInline
                    preload="auto"
                    onTimeUpdate={loopAtFourSeconds}
                  >
                    <source src={heroVideoWebm} type="video/webm" />
                    <source src={heroVideoMov} />
                  </video>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="servicios">
          <div className="container">
            <div className="section-heading">
              <h2>Nuestros Servicios Magicos</h2>
              <p>
                Cuidado dental pensado para cada etapa, con un estilo amigable,
                claro y profesional.
              </p>
            </div>

            <div className="service-grid">
              {services.map((service) => (
                <article className="service-card" key={service.title}>
                  <span className={`service-icon ${service.accent}`} />
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <a href={whatsappLink} target="_blank" rel="noreferrer">
                    Saber mas
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-kids" id="kids-corner">
          <div className="container">
            <div className="kids-panel">
              <div className="kids-grid">
                <div className="play-grid" aria-hidden="true">
                  {playItems.map((item) => (
                    <div
                      className={`play-card ${item.tone}`}
                      key={item.title}
                      style={{ "--tilt": item.tilt }}
                    >
                      <span className="play-icon" />
                      <strong>{item.title}</strong>
                    </div>
                  ))}
                </div>

                <div className="kids-copy" id="nosotros">
                  <h2>Kids Corner: Por que somos diferentes?</h2>
                  <p>
                    En Blue Kids cada cita se convierte en una experiencia mas
                    amable gracias a un entorno pensado para bajar la ansiedad y
                    aumentar la confianza.
                  </p>
                  <ul className="feature-list">
                    <li>Especialistas en manejo de conducta</li>
                    <li>Ambiente alegre, luminoso y seguro</li>
                    <li>Tratamientos suaves y comunicacion clara</li>
                  </ul>
                  <a
                    className="button button-gold"
                    href={whatsappLink}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Conoce a Nuestros Dentistas
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section section-light" id="testimonios">
          <div className="container">
            <div className="section-heading">
              <h2>Lo que dicen los padres</h2>
            </div>

            <div className="testimonial-grid">
              {testimonials.map((testimonial) => (
                <article className="testimonial-card" key={testimonial.author}>
                  <p className="quote">"{testimonial.quote}"</p>
                  <div className="testimonial-author">
                    <span className="avatar">{testimonial.author[0]}</span>
                    <div>
                      <strong>{testimonial.author}</strong>
                      <span>{testimonial.detail}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="contacto">
          <div className="container contact-grid">
            <div className="contact-copy">
              <div className="section-heading align-left">
                <h2>Listos para brillar?</h2>
                <p>
                  Estamos en una ubicacion comoda, con acceso sencillo y una
                  experiencia disenada para familias.
                </p>
              </div>

              <div className="contact-list">
                {contactItems.map((item) => (
                  <div className="contact-item" key={item.label}>
                    <span className="contact-dot" />
                    <div>
                      <strong>{item.label}</strong>
                      <p>{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <a
                className="button button-primary"
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
              >
                Contactar por WhatsApp
              </a>
            </div>

            <div className="map-card" aria-hidden="true">
              <div className="map-scene">
                <div className="map-tile map-tile-large" />
                <div className="map-tile map-tile-small a" />
                <div className="map-tile map-tile-small b" />
                <div className="map-tile map-tile-small c" />
                <div className="map-tile map-tile-small d" />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <img className="brand-logo" src={logo} alt="Blue Kids" />
            <p>
              Hacemos que la visita al dentista sea una experiencia amable y
              positiva para toda la familia.
            </p>
          </div>

          <div className="footer-links">
            <div>
              <h3>Explorar</h3>
              <a href="#servicios">Servicios</a>
              <a href="#nosotros">Nosotros</a>
              <a href="#kids-corner">Kids Corner</a>
            </div>
            <div>
              <h3>Ayuda</h3>
              <a href="#contacto">Emergencias</a>
              <a href="#testimonios">Preguntas Frecuentes</a>
              <a href="#contacto">Cita Online</a>
            </div>
            <div>
              <h3>Legal</h3>
              <a href="#inicio">Privacidad</a>
              <a href="#inicio">Terminos</a>
            </div>
          </div>
        </div>

        <div className="container footer-bottom">
          <span>© 2026 Blue Kids.</span>
          <span>Hecho con amor para sonrisas valientes.</span>
        </div>
      </footer>

      <a
        className="whatsapp-float"
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
        aria-label="Escribir por WhatsApp al 933050183"
      >
        <span className="whatsapp-float-icon">W</span>
        <span>WhatsApp</span>
      </a>
    </div>
  );
}

export default App;
