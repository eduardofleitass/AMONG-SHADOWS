const navItems = [
  { href: "#historia", label: "Historia" },
  { href: "#mecanicas", label: "Mecánicas" },
  { href: "#galeria", label: "Galería" },
];

const mechanics = [
  {
    key: "← →",
    title: "Caminar",
    description: "Recorre escenarios silenciosos y encuentra rutas entre las sombras.",
  },
  {
    key: "↑",
    title: "Saltar",
    description: "Supera desniveles, espacios rotos y peligros del entorno.",
  },
  {
    key: "↓",
    title: "Agacharse",
    description: "Escóndete, atraviesa espacios estrechos y evita ser visto.",
  },
  {
    key: "E",
    title: "Empujar",
    description: "Mueve objetos para abrir caminos y resolver puzles físicos.",
  },
];

const gameLoop = ["Explorar", "Sentir la amenaza", "Cruzar el umbral", "Resolver el entorno"];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Among Shadows, inicio">
          <span className="brand-mark" aria-hidden="true" />
          Among Shadows
        </a>

        <nav aria-label="Navegación principal">
          {navItems.map((item) => (
            <a href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-copy">
          <p className="eyebrow">Videojuego 2D · En desarrollo</p>
          <h1>
            Cuando el mundo se apaga,
            <span> empieza el verdadero viaje entre sombras.</span>
          </h1>
          <p className="hero-description">
            Una aventura narrativa de pixel art sobre un niño que debe atravesar
            dos mundos: el que lo rechaza y el que nace de sus propios miedos.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#historia">
              Descubrir la historia
            </a>
            <a className="button button-ghost" href="#mecanicas">
              Ver mecánicas
            </a>
          </div>

          <div className="project-status" aria-label="Estado del proyecto">
            <span className="status-light" aria-hidden="true" />
            Concepto inicial · Primer mundo en diseño
          </div>
        </div>

        {/* <div
          className="pixel-scene"
          role="img"
          aria-label="Un niño observa un bosque oscuro bajo una luna pálida"
        >
          <div className="moon" />
          <div className="fog fog-one" />
          <div className="fog fog-two" />
          <div className="mountain mountain-left" />
          <div className="mountain mountain-right" />
          <div className="dead-tree tree-left"><span /></div>
          <div className="dead-tree tree-right"><span /></div>
          <div className="child"><span /></div>
          <div className="ground" />
          <div className="scene-label">El otro lado</div>
        </div> */}
        <div className="pixel-scene">
  <img
    className="alternate-world-image"
    src="/alterno.png"
    aria-label="El protagonista caminando por el mundo alterno"
  />
</div>
      </section>

      <section className="story section-shell" id="historia">
        <div className="section-heading">
          <p className="section-index">01 / Historia</p>
          <h2>Dos mundos. Una misma herida.</h2>
        </div>

        <div className="story-grid">
          <div className="story-copy">
            <p className="lead">
              Todo comienza en un lugar aparentemente normal, donde un niño
              aprende a convivir con el desprecio por su apariencia y su forma
              de ser.
            </p>
            <p>
              En los momentos de mayor ansiedad, la realidad se rompe. El ruido
              desaparece, el paisaje pierde su color y el protagonista despierta
              en una zona hostil construida con sus temores. Cada regreso revela
              algo nuevo sobre lo que vive y sobre aquello que intenta ocultar.
            </p>
          </div>

          <blockquote>
            <span aria-hidden="true">“</span>
            Hay lugares a los que nadie quiere volver.<span aria-hidden="true">”</span>
          </blockquote>
        </div>
      </section>

      <section className="mechanics section-shell" id="mecanicas">
        <div className="section-heading mechanics-heading">
          <p className="section-index">02 / Mecánicas</p>
          <div>
            <h2>Moverse también es resistir.</h2>
            <p className="section-intro">
              Controles simples para una experiencia centrada en la atmósfera,
              la exploración y los pequeños puzles del entorno.
            </p>
          </div>
        </div>

        <div className="mechanics-grid">
          {mechanics.map((mechanic, index) => (
            <article className="mechanic-card" key={mechanic.title}>
              <div className="mechanic-topline">
                <span className="mechanic-number">0{index + 1}</span>
                <kbd>{mechanic.key}</kbd>
              </div>
              <h3>{mechanic.title}</h3>
              <p>{mechanic.description}</p>
            </article>
          ))}
        </div>

        <div className="game-loop" aria-label="Ciclo principal del juego">
          <p>El ciclo del juego</p>
          <ol>
            {gameLoop.map((step, index) => (
              <li key={step}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="gallery section-shell" id="galeria">
        <div className="section-heading gallery-heading">
          <p className="section-index">03 / Galería</p>
          <div>
            <h2>Fragmentos del viaje.</h2>
            <p className="section-intro">
              Espacios preparados para mostrar escenarios, personajes y avances
              cuando las primeras capturas estén listas.
            </p>
          </div>
        </div>

        <div className="gallery-grid">
          <div className="shot-placeholder shot-large">
            <div className="placeholder-art normal-world" aria-hidden="true">
              <span className="building building-one" />
              <span className="building building-two" />
              <span className="street" />
            </div>
            <div className="shot-meta">
              <span>Captura 01</span>
              <p>El mundo cotidiano</p>
            </div>
          </div>

          <div className="shot-placeholder">
            <div className="placeholder-art dark-world" aria-hidden="true">
              <span className="rift" />
            </div>
            <div className="shot-meta">
              <span>Captura 02</span>
              <p>La zona oscura</p>
            </div>
          </div>

          <div className="shot-placeholder">
            <div className="placeholder-art character-study" aria-hidden="true">
              <span className="figure-head" />
              <span className="figure-body" />
            </div>
            <div className="shot-meta">
              <span>Captura 03</span>
              <p>Diseño del protagonista</p>
            </div>
          </div>
        </div>
      </section>

      <footer>
        <p>Un juego sobre lo que no siempre se puede decir.</p>
        <span>© Concepto en desarrollo · Among Shadows</span>
      </footer>
    </main>
  );
}
