import { useEffect, useState } from 'react'
import { coursework, experience, featuredProjects, moreProjects, toolkit } from './data.js'

const allProjects = [
  ...featuredProjects.map((p) => ({ ...p, featured: true })),
  ...moreProjects.map((p) => ({ ...p, featured: false })),
]
const filters = ['All', 'Analytics', 'Research', 'Web']

function ProjectRow({ project, index }) {
  const [open, setOpen] = useState(index === 0)
  return (
    <article className={`project ${open ? 'open' : ''}`}>
      <button className="project-head" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span className="project-num">{String(index + 1).padStart(2, '0')}</span>
        <span className="project-title">{project.title}</span>
        <span className="project-cat">{project.category}{project.featured ? ' · Featured' : ''}</span>
        <span className="project-toggle">{open ? '−' : '+'}</span>
      </button>
      {open && (
        <div className="project-body">
          <div className="project-side">
            <p className="meta">{project.meta}</p>
            <p className="stack">{project.stack.join(' / ')}</p>
            {project.link && (
              <a className="text-link" href={project.link} target="_blank" rel="noreferrer">
                {project.linkLabel || 'View project'} ↗
              </a>
            )}
          </div>
          <div>
            <p className="pitch">{project.pitch}</p>
            <ul>
              {project.bullets.map((b) => <li key={b}>{b}</li>)}
            </ul>
          </div>
        </div>
      )}
    </article>
  )
}

export default function App() {
  const [filter, setFilter] = useState('All')
  const [scrolled, setScrolled] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const [time, setTime] = useState('')
  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString('en-US', { timeZone: 'America/New_York', hour: 'numeric', minute: '2-digit' }))
    tick(); const id = setInterval(tick, 30000); return () => clearInterval(id)
  }, [])
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const obs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) e.target.classList.add('in') }), { threshold: 0.08 })
    els.forEach((el) => obs.observe(el)); return () => obs.disconnect()
  }, [filter])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const visible = filter === 'All' ? allProjects : allProjects.filter((p) => p.category === filter)

  return (
    <div className={`page ${collapsed ? 'collapsed' : ''}`}>
      <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <button className="collapse-btn" onClick={() => setCollapsed(!collapsed)} aria-label="Toggle sidebar">{collapsed ? '›' : '‹'}</button>
        <a className="brand" href="#top">Ayoub Yassine</a>
        <p className="side-status"><span className="dot" /> Open to full-time roles<br />New York · {time} ET</p>
        <nav>
          <a href="#work">Work</a>
          <a href="#projects">Projects</a>
          <a href="#toolkit">Toolkit</a>
          <a href="#about">About</a>
        </nav>
        <a className="nav-resume" href="/resume.pdf" target="_blank" rel="noreferrer">Resume ↗</a>
      </header>

      <main id="top">
        <section className="hero reveal">
          <div className="hero-main">
            <p className="kicker">Boston University — Media Science &amp; Computer Science — Jan. 2027</p>
            <h1>Ayoub<br />Yassine</h1>
            <p className="hero-role">Marketing analytics</p>
            <p className="hero-line">
              I want to work where marketing meets data:
              understanding audiences, measuring what actually works,
              and helping teams make better decisions because of it.
            </p>
            <p className="hero-links">
              <a href="#projects">Selected work ↓</a>
              <a href="mailto:ayoub.yassine2022@gmail.com">ayoub.yassine2022@gmail.com</a>
            </p>
          </div>
          <figure className="portrait">
            <img src="/profile.jpg" alt="Ayoub Yassine" />
            <figcaption>
              <span>Open to any major city in the US</span>
              <span>Seeking full-time roles from Jan. 2027</span>
            </figcaption>
          </figure>
        </section>

        <section id="work" className="section reveal">
          <div className="section-head">
            <span className="section-num">01</span>
            <h2>Work</h2>
          </div>
          <div className="work-list">
            {experience.map((job) => (
              <article className="job" key={`${job.org}-${job.role}`}>
                <div className="job-meta">
                  <span>{job.dates}</span>
                  {job.place && <span>{job.place}</span>}
                </div>
                <div className="job-main">
                  <h3>{job.role} <span>— {job.org}</span></h3>
                  <ul>{job.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="section reveal">
          <div className="section-head">
            <span className="section-num">02</span>
            <h2>Projects</h2>
          </div>
          <div className="filters">
            {filters.map((name) => (
              <button key={name} className={filter === name ? 'active' : ''} onClick={() => setFilter(name)}>
                {name}
              </button>
            ))}
          </div>
          <div className="project-list">
            {visible.map((project, i) => (
              <ProjectRow key={project.title} project={project} index={i} />
            ))}
          </div>
        </section>

        <section id="toolkit" className="section reveal">
          <div className="section-head">
            <span className="section-num">03</span>
            <h2>Toolkit</h2>
          </div>
          <div className="toolkit">
            {toolkit.map((group) => (
              <div className="tool-group" key={group.heading}>
                <h3>{group.heading}</h3>
                <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            ))}
            <div className="tool-group">
              <h3>Relevant coursework</h3>
              <ul>{coursework.map((c) => <li key={c.code}>{c.title}</li>)}</ul>
            </div>
          </div>
        </section>

        <section id="about" className="section about reveal">
          <div className="section-head">
            <span className="section-num">04</span>
            <h2>Off the clock</h2>
          </div>
          <div className="about-grid">
            <p>
              I follow soccer and basketball tactically — shape, pressing, how a coach changes a game — not just highlights. I love talking sports especially if you're a Manchester United or New York Knicks fan like myself.
            </p>
            <p>
              Other than sports I like listening to new music, more specifically jazz and instrumental music. I am also interested in learning about the planet before humans were around. Lastly I am a big fan of video games, Metal Gear Solid and Elden Ring being among my favorites.
            </p>
          </div>
        </section>

        <div className="ticker" aria-hidden="true"><div className="ticker-track">Soccer tactics · Basketball · Jazz · Instrumental music · Metal Gear Solid · Elden Ring · Manchester United · New York Knicks ·&nbsp;Soccer tactics · Basketball · Jazz · Instrumental music · Metal Gear Solid · Elden Ring · Manchester United · New York Knicks ·&nbsp;</div></div>
        <section id="contact" className="contact reveal">
          <p className="kicker light">05 — Contact</p>
          <h2>Let's connect.</h2>
          <p className="contact-line">
            If you want to reach out about an opportunity, or talk
            games, sports, music, or anything else, I'd love to have a conversation.
          </p>
          <p className="contact-links">
            <a href="mailto:ayoub.yassine2022@gmail.com">ayoub.yassine2022@gmail.com ↗</a>
            <a href="https://github.com/Ayoub-Yassine-04" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href="/resume.pdf" target="_blank" rel="noreferrer">Resume ↗</a>
          </p>
        </section>
      </main>

      <footer>
        <span>© 2026 Ayoub Yassine</span>
        <span>Open to any major city in the US</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  )
}
