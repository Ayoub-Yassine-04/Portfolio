import { useEffect, useState } from 'react'
import { coursework, experience, featuredProjects, moreProjects, toolkit } from './data.js'

const allProjects = [
  ...featuredProjects.map((p) => ({ ...p, featured: true })),
  ...moreProjects.map((p) => ({ ...p, featured: false })),
]
const filters = ['All', 'Analytics', 'Research', 'Web']
const offClockPhotos = [
  { src: '/offclock-1.jpg', caption: 'At the 2025 Club World Cup final' },
  { src: '/offclock-2.jpg', caption: 'At a Maluma concert', position: '50% 18%' },
]

function Slideshow() {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (offClockPhotos.length < 2) return
    const id = setInterval(() => setI((v) => (v + 1) % offClockPhotos.length), 4000)
    return () => clearInterval(id)
  }, [])
  return (
    <div className="slideshow">
      {offClockPhotos.map((photo, idx) => (
        <img key={photo.src} src={photo.src} alt={photo.caption} className={idx === i ? 'show' : ''} style={{ objectPosition: photo.position || '50% 50%' }} />
      ))}
      <span className="slideshow-caption" key={i}>{offClockPhotos[i].caption}</span>
    </div>
  )
}

function ProjectRow({ project, index }) {
  const [open, setOpen] = useState(index === 0)
  return (
    <article className={`project ${open ? 'open' : ''}`}>
      <button className="project-head" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span className="project-num">{String(index + 1).padStart(2, '0')}</span>
        <span className="project-title">{project.title}</span>
        <span className="project-cat">{project.category}</span>
        <span className="project-toggle">{open ? '−' : '+'}</span>
      </button>
      {open && (
        <div className="project-body">
          <p className="meta">{project.meta} — {project.stack.join(' / ')}</p>
          <p className="pitch">{project.pitch}</p>
          <ul>{project.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
          {project.link && (
            <a className="text-link" href={project.link} target="_blank" rel="noreferrer">
              {project.linkLabel || 'View project'} ↗
            </a>
          )}
        </div>
      )}
    </article>
  )
}

export default function App() {
  const [filter, setFilter] = useState('All')
  const [time, setTime] = useState('')
  const [word, setWord] = useState(0)
  const words = ['audiences', 'campaigns', 'funnels', 'retention', 'what actually works']
  useEffect(() => { const id = setInterval(() => setWord((w) => (w + 1) % words.length), 2200); return () => clearInterval(id) }, [])
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const onScroll = () => { const h = document.documentElement; setProgress(h.scrollTop / (h.scrollHeight - h.clientHeight)) }
    window.addEventListener('scroll', onScroll, { passive: true }); return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString('en-US', { timeZone: 'America/New_York', hour: 'numeric', minute: '2-digit' }))
    tick(); const id = setInterval(tick, 30000); return () => clearInterval(id)
  }, [])
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const obs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) e.target.classList.add('in') }), { threshold: 0.06 })
    els.forEach((el) => obs.observe(el)); return () => obs.disconnect()
  }, [filter])
  const visible = filter === 'All' ? allProjects : allProjects.filter((p) => p.category === filter)

  return (
    <div className="page">
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />
      <header className="topbar">
        <span className="status"><span className="dot" /> Open to full-time roles</span>
        <span className="top-meta">New York · {time} ET</span>
        <nav>
          <a href="#work">Work</a>
          <a href="#projects">Projects</a>
          <a href="#toolkit">Toolkit</a>
          <a href="#about">About</a>
          <a href="/resume.pdf" target="_blank" rel="noreferrer">Resume ↗</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero reveal">
          <div className="hero-text">
            <p className="kicker">Boston University — Media Science &amp; Computer Science — Jan. 2027</p>
            <h1>Ayoub<br />Yassine</h1>
            <p className="hero-role">Marketing analytics</p>
            <p className="hero-para">
              I want to work where marketing meets data: understanding <span className="rotator" key={word}>{words[word]}</span>,
              measuring what actually works, and helping teams make better decisions
              because of it. Recently that meant a <a href="#projects">dashboard for 7,000+ users at Ubiq</a>,
              a <a href="#projects">GA4 ecommerce analysis in BigQuery</a>, and judging
              where an AI model's labels break on 406 vaccination tweets.
            </p>
            <p className="hero-links">
              <a href="#projects">Selected work ↓</a>
              <a href="mailto:ayoub.yassine2022@gmail.com">ayoub.yassine2022@gmail.com</a>
            </p>
          </div>
          <figure className="hero-photo">
            <img src="/profile.jpg" alt="Ayoub Yassine" />
            <figcaption>Open to any major city in the US<br />Seeking full-time roles from Jan. 2027</figcaption>
          </figure>
        </section>
          <div className="ticker" aria-hidden="true">
            <div className="ticker-track">
              {'SQL · Python · Excel · BigQuery · Streamlit · SPSS · HubSpot · Market research · Statistical analysis · WordPress · '.repeat(4)}
            </div>
          </div>

        <section id="work" className="section reveal">
          <div className="section-head"><span className="section-num">01</span><h2>Work</h2></div>
          {experience.map((job) => (
            <article className="job" key={`${job.org}-${job.role}`}>
              <div className="job-top">
                <h3>{job.role} <span>— {job.org}</span></h3>
                <span className="job-dates">{job.dates}{job.place ? ` · ${job.place}` : ''}</span>
              </div>
              <ul>{job.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
            </article>
          ))}
        </section>

        <section id="projects" className="section reveal">
          <div className="section-head"><span className="section-num">02</span><h2>Projects</h2></div>
          <div className="filters">
            {filters.map((name) => (
              <button key={name} className={filter === name ? 'active' : ''} onClick={() => setFilter(name)}>{name}</button>
            ))}
          </div>
          {visible.map((project, i) => <ProjectRow key={project.title} project={project} index={i} />)}
        </section>

        <section id="toolkit" className="section reveal">
          <div className="section-head"><span className="section-num">03</span><h2>Toolkit</h2></div>
          <div className="toolkit">
            {toolkit.map((group) => (
              <div className="tool-group" key={group.heading}>
                <h3>{group.heading}</h3>
                <p>{group.items.join(' · ')}</p>
              </div>
            ))}
            <div className="tool-group">
              <h3>Relevant coursework</h3>
              <p>{coursework.map((c) => c.title).join(' · ')}</p>
            </div>
          </div>
        </section>

        <section id="about" className="section reveal">
          <div className="section-head"><span className="section-num">04</span><h2>Off the clock</h2></div>
          <div className="about-layout">
          <div>
          <p className="about-p">
            I follow soccer and basketball tactically — shape, pressing, how a coach changes a game — not just highlights. I love talking sports especially if you're a Manchester United or New York Knicks fan like myself.
          </p>
          <p className="about-p">
            Other than sports I like listening to new music, more specifically jazz and instrumental music. I am also interested in learning about the planet before humans were around. Lastly I am a big fan of video games, Metal Gear Solid and Elden Ring being among my favorites.
          </p>
          </div>
          <Slideshow />
          </div>
        </section>

        <section id="contact" className="contact reveal">
          <p className="kicker">05 — Contact</p>
          <h2>Let's connect.</h2>
          <p className="contact-line">
            If you want to reach out about an opportunity, or talk
            games, sports, music, or anything else, I'd love to have a conversation.
          </p>
          <p className="contact-links">
            <a href="mailto:ayoub.yassine2022@gmail.com">ayoub.yassine2022@gmail.com ↗</a>
            <a href="https://www.linkedin.com/in/ayoub-yassine-56764b316" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href="https://github.com/Ayoub-Yassine-04" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href="/resume.pdf" target="_blank" rel="noreferrer">Resume ↗</a>
          </p>
        </section>
      </main>

      <footer>
        <span>© 2026 Ayoub Yassine</span>
        <span>Open to full-time roles</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  )
}
