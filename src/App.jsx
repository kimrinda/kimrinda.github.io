const projects = [
  {
    name: 'Starboy',
    tags: ['Godot 4.8', 'GDScript', '3D Kaiju Game'],
    description: 'A kid hero defends a modern city from a giant monster in an offline 3D action game for Android and PC.',
    href: 'https://github.com/kimrinda/Starboy',
    className: 'project-card project-card--tall',
    visual: 'kaiju',
  },
  {
    name: 'Arcanum',
    tags: ['Vanilla JavaScript', 'Three.js', 'WebGL'],
    description: 'Explore a walled kingdom as a skeleton mage, shape a nine spell loadout, and face monster waves in your browser.',
    href: 'https://kimrinda.github.io/Arcanum/',
    className: 'project-card',
    visual: 'magic',
  },
  {
    name: 'nk-cli',
    tags: ['Node.js', 'JavaScript', 'CLI'],
    description: 'A dual engine scraper with stealth browser and fast HTTP modes, resumable progress, and structured JSON output.',
    href: 'https://github.com/kimrinda/nk-cli',
    className: 'project-card',
    visual: 'terminal',
  },
  {
    name: 'nk-sites',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    description: 'A local first media browser with JSON and Prisma modes, bookmarks, history, and resume features.',
    href: 'https://github.com/kimrinda/nk-sites',
    className: 'project-card',
    visual: 'index',
  },
  {
    name: 'trafexia',
    tags: ['Electron', 'Vue 3', 'TypeScript'],
    description: 'A desktop application for intercepting and analyzing HTTP and HTTPS traffic from mobile devices.',
    href: 'https://github.com/kimrinda/trafexia',
    className: 'project-card',
    visual: 'wave',
  },
  {
    name: 'cloudflare-r2-cli',
    tags: ['Node.js', 'Cloudflare R2', 'CLI'],
    description: 'A command line uploader for files and directories, with concurrent uploads and JSON reporting.',
    href: 'https://github.com/kimrinda/cloudflare-r2-cli',
    className: 'project-card',
    visual: 'upload',
  },
]

const stack = [
  ['Systems', 'Node.js, TypeScript, Electron, Vue, React'],
  ['Tools', 'CLI design, automation, data pipelines, cloud storage'],
  ['Games', 'Godot, GDScript, Three.js, WebGL, Blender'],
  ['Craft', 'Static sites, GitHub Actions, small surfaces, clear signals'],
]

function Spark() {
  return (
    <svg className="spark" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2 14.4 9.6 22 12 14.4 14.4 12 22 9.6 14.4 2 12 9.6 9.6Z" />
      <circle cx="12" cy="12" r="1.7" />
    </svg>
  )
}

function Arrow() {
  return <span className="arrow" aria-hidden="true">↗</span>
}

function KaijuVisual() {
  return (
    <svg className="visual visual--kaiju" viewBox="0 0 360 210" role="img" aria-label="Wireframe kaiju over a city grid">
      <defs>
        <linearGradient id="kaijuSky" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#0b2440" />
          <stop offset="1" stopColor="#07111f" />
        </linearGradient>
      </defs>
      <rect width="360" height="210" rx="10" fill="url(#kaijuSky)" />
      <path d="M0 168 54 128 96 158 142 116 196 160 246 122 302 158 360 126V210H0Z" fill="none" stroke="#155e75" />
      <path d="M0 184H360M0 198H360M28 210 76 164M96 210 124 164M168 210 176 164M240 210 228 164M316 210 282 164" stroke="#164e63" />
      <g fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinejoin="round">
        <path d="M72 166c28 8 48 2 62-18l20-34 28-42 38-18 42 8 28-10 22 12-24 12 8 22-30 8-12 34 14 34h-28l-16-30-22 8-8 28H164l4-34-28 10c-18 12-42 16-68 10Z" />
        <path d="M154 114l-18-22 28 6 4-28 18 22 12-30 16 28 24-18 2 30" />
        <path d="M182 72l24 34 34 8M206 106l-6 42M240 114l-18 34M288 52l-20 20M262 62l26 10" stroke="#7dd3fc" />
        <circle cx="286" cy="58" r="3" fill="#bae6fd" stroke="none" />
      </g>
    </svg>
  )
}

function MagicVisual() {
  return (
    <svg className="visual visual--small" viewBox="0 0 120 120" role="img" aria-label="Magic circle">
      <g fill="none" stroke="#38bdf8" strokeWidth="2">
        <circle cx="60" cy="60" r="46" />
        <circle cx="60" cy="60" r="34" stroke="#155e75" />
        <path d="M60 18 96 82H24Z M60 102 24 38h72Z" />
        <circle cx="60" cy="60" r="10" />
        <path d="M60 8v14M60 98v14M8 60h14M98 60h14" />
      </g>
      <circle cx="60" cy="60" r="3" fill="#bae6fd" />
    </svg>
  )
}

function TerminalVisual() {
  return (
    <div className="terminal" aria-hidden="true">
      <span><b>$</b> nk-cli --help</span>
      <span className="terminal__ok">✓ dual engine ready</span>
    </div>
  )
}

function MiniVisual({ type }) {
  if (type === 'index') {
    return (
      <svg className="visual visual--mini" viewBox="0 0 96 64" aria-hidden="true">
        <rect x="4" y="4" width="88" height="56" rx="8" />
        <path d="M18 20h42M18 32h58M18 44h34" />
        <circle cx="18" cy="20" r="3" /><circle cx="18" cy="32" r="3" /><circle cx="18" cy="44" r="3" />
      </svg>
    )
  }
  if (type === 'wave') {
    return (
      <svg className="visual visual--mini" viewBox="0 0 96 64" aria-hidden="true">
        <rect x="4" y="4" width="88" height="56" rx="8" />
        <path d="M14 32h6l4-14 6 28 6-36 7 44 6-30 5 18 4-10h24" />
      </svg>
    )
  }
  return (
    <svg className="visual visual--mini" viewBox="0 0 96 64" aria-hidden="true">
      <rect x="4" y="4" width="88" height="56" rx="8" />
      <path d="M18 44h60M48 44V20M36 30l12-12 12 12" />
      <path className="visual__fill" d="M18 50h42" />
    </svg>
  )
}

function ProjectVisual({ type }) {
  if (type === 'kaiju') return <KaijuVisual />
  if (type === 'magic') return <MagicVisual />
  if (type === 'terminal') return <TerminalVisual />
  return <MiniVisual type={type} />
}

export default function App() {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#projects">Skip to projects</a>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="kimrinda home">
          <Spark />
          <span>kimrinda</span>
        </a>
        <nav aria-label="Primary">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#stack">Stack</a>
          <a href="https://github.com/kimrinda">GitHub</a>
        </nav>
        <span className="status"><i /> Mars / remote</span>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <h1 id="hero-title">Less noise. More signal.</h1>
          <p className="hero__role">
            engineer <span>◆</span> builder <span>◆</span> quiet craftsman
          </p>
          <div className="code-card" aria-label="Profile code">
            <div className="code-card__bar" aria-hidden="true"><i /><i /><i /></div>
            <pre><code>
              <span className="tok-key">const</span> kimrinda = {'{'}{'\n'}
              {'  '}role: <span className="tok-string">"Builder"</span>,{'\n'}
              {'  '}focus: [<span className="tok-string">"systems"</span>, <span className="tok-string">"tools"</span>, <span className="tok-string">"games"</span>],{'\n'}
              {'  '}location: <span className="tok-string">"Mars"</span>{'\n'}
              {'}'};
            </code></pre>
          </div>
        </section>

        <section className="section" id="projects" aria-labelledby="projects-title">
          <div className="section__head">
            <Spark />
            <h2 id="projects-title">Selected Projects</h2>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <a className={project.className} href={project.href} key={project.name}>
                <span className="project-card__top">
                  <span className="project-card__name">{project.name}</span>
                  <Arrow />
                </span>
                <span className="tags">
                  {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </span>
                <span className="project-card__copy">{project.description}</span>
                <ProjectVisual type={project.visual} />
              </a>
            ))}
          </div>
        </section>

        <section className="section split" id="about" aria-labelledby="about-title">
          <div>
            <div className="section__head">
              <Spark />
              <h2 id="about-title">About</h2>
            </div>
            <p>
              I build practical systems, focused tools, and games with a bias for
              direct feedback. Small surfaces, honest constraints, and work that
              can be inspected.
            </p>
          </div>
          <div className="signal-card">
            <span>Current signal</span>
            <strong>Systems, tools, games.</strong>
            <p>Less decoration. More working surface.</p>
          </div>
        </section>

        <section className="section" id="stack" aria-labelledby="stack-title">
          <div className="section__head">
            <Spark />
            <h2 id="stack-title">Stack</h2>
          </div>
          <div className="stack-grid">
            {stack.map(([title, copy]) => (
              <article className="stack-card" key={title}>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <span><Spark /> kimrinda</span>
        <span>Less noise. More signal.</span>
        <a href="https://github.com/kimrinda">GitHub ↗</a>
      </footer>
    </div>
  )
}
