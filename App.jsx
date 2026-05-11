import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Home", "About", "Skills", "Projects", "Contact"];

const SKILLS = [
  { name: "React", icon: "⚛️", cat: "Frontend" },
  { name: "JavaScript", icon: "🟨", cat: "Frontend" },
  { name: "HTML & CSS", icon: "🎨", cat: "Frontend" },
  { name: "Python", icon: "🐍", cat: "Backend" },
  { name: "Node.js", icon: "🟢", cat: "Backend" },
  { name: "Responsive Design", icon: "📱", cat: "Design" },
  { name: "VS Code", icon: "🖥️", cat: "Tools" },
  { name: "Team Collaboration", icon: "🤝", cat: "Soft Skills" },
];

export default function App() {
  const [active, setActive] = useState("Home");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const roles = ["Full Stack Developer", "React Enthusiast", "IoT Innovator", "Problem Solver"];
  const roleIndex = useRef(0);
  const charIndex = useRef(0);
  const deleting = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const tick = () => {
      const current = roles[roleIndex.current];
      if (!deleting.current) {
        setTyped(current.slice(0, charIndex.current + 1));
        charIndex.current++;
        if (charIndex.current === current.length) {
          deleting.current = true;
          setTimeout(tick, 1400);
          return;
        }
      } else {
        setTyped(current.slice(0, charIndex.current - 1));
        charIndex.current--;
        if (charIndex.current === 0) {
          deleting.current = false;
          roleIndex.current = (roleIndex.current + 1) % roles.length;
        }
      }
      setTimeout(tick, deleting.current ? 60 : 90);
    };
    const t = setTimeout(tick, 500);
    return () => clearTimeout(t);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setActive(id);
    setMenuOpen(false);
  };

  return (
    <div className="app">
      {/* Animated BG */}
      <div className="bg-layer">
        <div className="orb orb1" />
        <div className="orb orb2" />
        <div className="orb orb3" />
        <div className="grid-overlay" />
      </div>

      {/* Navbar */}
      <nav className={`nav${scrolled ? " nav--scrolled" : ""}`}>
        <div className="nav__brand">
          <span className="nav__logo">SV</span>
          <span className="nav__name">Shiyam V</span>
        </div>
        <ul className="nav__links">
          {NAV_LINKS.map((l) => (
            <li key={l}>
              <button
                className={`nav__link${active === l ? " nav__link--active" : ""}`}
                onClick={() => scrollTo(l)}
              >
                {l}
              </button>
            </li>
          ))}
        </ul>
        <button className="nav__burger" onClick={() => setMenuOpen(!menuOpen)} aria-label="menu">
          <span /><span /><span />
        </button>
        {menuOpen && (
          <div className="mobile-menu">
            {NAV_LINKS.map((l) => (
              <button key={l} className="mobile-menu__link" onClick={() => scrollTo(l)}>{l}</button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero */}
      <section id="home" className="hero">
        <div className="hero__content">
          <div className="hero__badge">👋 Welcome to my portfolio</div>
          <h1 className="hero__title">
            Hi, I'm <span className="hero__name">Shiyam V</span>
          </h1>
          <div className="hero__role">
            <span className="hero__typed">{typed}</span>
            <span className="cursor">|</span>
          </div>
          <p className="hero__desc">
            A passionate Full Stack Developer fresher crafting responsive, dynamic web experiences with modern technologies.
          </p>
          <div className="hero__actions">
            <button className="btn btn--primary" onClick={() => scrollTo("Projects")}>
              View Projects
            </button>
            <button className="btn btn--outline" onClick={() => scrollTo("Contact")}>
              Contact Me
            </button>
          </div>
          <div className="hero__socials">
            <a href="mailto:vshiyam455@gmail.com" className="social-pill">✉️ Email</a>
            <span className="social-pill">📍 Coimbatore</span>
          </div>
        </div>
        <div className="hero__visual">
          <div className="avatar-ring">
            <div className="avatar">SV</div>
            <div className="ring ring1" />
            <div className="ring ring2" />
          </div>
          <div className="floating-tag tag1">⚛️ React</div>
          <div className="floating-tag tag2">🐍 Python</div>
          <div className="floating-tag tag3">🌐 IoT</div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="section about">
        <div className="section__inner">
          <div className="section__label">— Who I Am</div>
          <h2 className="section__title">About <span>Me</span></h2>
          <div className="about__grid">
            <div className="about__card about__card--main">
              <p>
                I am a passionate and motivated <strong>Full Stack Developer fresher</strong> with knowledge in both front-end and back-end development. I enjoy creating responsive, user-friendly, and dynamic web applications.
              </p>
              <p>
                I have worked on projects using <strong>HTML, CSS, JavaScript, React, Python</strong>, and database technologies. I am eager to learn new technologies, improve my coding skills, and contribute to real-world software development projects.
              </p>
              <p>
                I am a quick learner, a good team player, and dedicated to building efficient and creative solutions. My goal is to grow as a professional developer and contribute to the success of the organization through continuous learning and hard work.
              </p>
            </div>
            <div className="about__facts">
              <div className="fact-card">
                <div className="fact-icon">🎓</div>
                <div>
                  <div className="fact-label">College</div>
                  <div className="fact-value">Sri Ramakrishna College of Arts & Science</div>
                </div>
              </div>
              <div className="fact-card">
                <div className="fact-icon">📍</div>
                <div>
                  <div className="fact-label">Location</div>
                  <div className="fact-value">Coimbatore, Tamil Nadu</div>
                </div>
              </div>
              <div className="fact-card">
                <div className="fact-icon">💼</div>
                <div>
                  <div className="fact-label">Status</div>
                  <div className="fact-value">Fresher · Open to Opportunities</div>
                </div>
              </div>
              <div className="fact-card">
                <div className="fact-icon">✉️</div>
                <div>
                  <div className="fact-label">Email</div>
                  <div className="fact-value">vshiyam455@gmail.com</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="section skills">
        <div className="section__inner">
          <div className="section__label">— What I Know</div>
          <h2 className="section__title">My <span>Skills</span></h2>
          <div className="skills__grid">
            {SKILLS.map((s, i) => (
              <div className="skill-card" key={s.name} style={{ animationDelay: `${i * 0.07}s` }}>
                <div className="skill-card__icon">{s.icon}</div>
                <div className="skill-card__name">{s.name}</div>
                <div className="skill-card__cat">{s.cat}</div>
              </div>
            ))}
          </div>
          <div className="skills__bars">
            {[
              { label: "Frontend (HTML/CSS/JS/React)", pct: 82 },
              { label: "Backend (Python / Node.js)", pct: 68 },
              { label: "Responsive Design", pct: 85 },
              { label: "Problem Solving", pct: 78 },
            ].map((b) => (
              <div className="bar-item" key={b.label}>
                <div className="bar-label">
                  <span>{b.label}</span><span>{b.pct}%</span>
                </div>
                <div className="bar-track">
                  <div className="bar-fill" style={{ "--pct": `${b.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section projects">
        <div className="section__inner">
          <div className="section__label">— What I've Built</div>
          <h2 className="section__title">Latest <span>Project</span></h2>
          <div className="project-showcase">
            <div className="project-card project-card--featured">
              <div className="project-card__badge">🏆 Featured Project</div>
              <div className="project-card__visual">
                <div className="iot-anim">
                  <div className="iot-car">🚗</div>
                  <div className="iot-temp">🌡️ 42°C</div>
                  <div className="iot-window">🪟 Auto</div>
                  <div className="iot-arrows">↕️</div>
                </div>
              </div>
              <div className="project-card__info">
                <h3 className="project-card__title">IoT Smart Vehicle Window System</h3>
                <p className="project-card__desc">
                  An IoT-based smart vehicle system that detects high temperature and automatically adjusts the car windows for better airflow and heat control. The project uses temperature sensors and automation to improve passenger comfort and vehicle safety.
                </p>
                <div className="project-card__tags">
                  {["IoT", "Temperature Sensors", "Automation", "Embedded Systems", "Vehicle Safety"].map(t => (
                    <span className="tag" key={t}>{t}</span>
                  ))}
                </div>
                <div className="project-card__highlights">
                  <div className="highlight">
                    <span className="highlight__icon">🌡️</span>
                    <span>Auto temperature detection</span>
                  </div>
                  <div className="highlight">
                    <span className="highlight__icon">🪟</span>
                    <span>Smart window adjustment</span>
                  </div>
                  <div className="highlight">
                    <span className="highlight__icon">🛡️</span>
                    <span>Passenger safety focus</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section contact">
        <div className="section__inner">
          <div className="section__label">— Get In Touch</div>
          <h2 className="section__title">Contact <span>Me</span></h2>
          <div className="contact__grid">
            <div className="contact__info">
              <p className="contact__intro">
                I'm currently open to new opportunities. Whether you have a question or just want to say hello — my inbox is always open!
              </p>
              <div className="contact__items">
                <a href="mailto:vshiyam455@gmail.com" className="contact-item">
                  <div className="contact-item__icon">✉️</div>
                  <div>
                    <div className="contact-item__label">Email</div>
                    <div className="contact-item__value">vshiyam455@gmail.com</div>
                  </div>
                </a>
                <div className="contact-item">
                  <div className="contact-item__icon">📍</div>
                  <div>
                    <div className="contact-item__label">Location</div>
                    <div className="contact-item__value">Coimbatore, Tamil Nadu</div>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-item__icon">📞</div>
                  <div>
                    <div className="contact-item__label">Mobile</div>
                    <div className="contact-item__value">987654321</div>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-item__icon">🎓</div>
                  <div>
                    <div className="contact-item__label">College</div>
                    <div className="contact-item__value">Sri Ramakrishna College of Arts & Science</div>
                  </div>
                </div>
              </div>
            </div>
            <form className="contact__form" onSubmit={e => { e.preventDefault(); alert("Message sent! I'll get back to you soon 🚀"); }}>
              <div className="form-group">
                <label>Your Name</label>
                <input type="text" placeholder="Enter your name" required />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" placeholder="Enter your email" required />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea placeholder="Write your message..." rows={5} required />
              </div>
              <button type="submit" className="btn btn--primary btn--full">
                Send Message 🚀
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer__inner">
          <div className="footer__brand">Shiyam V</div>
          <p className="footer__copy">Designed & Built by Shiyam V · Full Stack Developer Fresher</p>
          <p className="footer__sub">© {new Date().getFullYear()} · Coimbatore</p>
        </div>
      </footer>

      <style>{CSS}</style>
    </div>
  );
}

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #050b14;
    --bg2: #0a1628;
    --bg3: #0f1f38;
    --accent: #00d4ff;
    --accent2: #7c3aed;
    --accent3: #f59e0b;
    --text: #e8f4fd;
    --text2: #8ab4d4;
    --card: rgba(10, 25, 50, 0.7);
    --border: rgba(0, 212, 255, 0.15);
    --glow: 0 0 30px rgba(0, 212, 255, 0.25);
  }

  html { scroll-behavior: smooth; }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: 'DM Sans', sans-serif;
    overflow-x: hidden;
    line-height: 1.7;
  }

  .app { position: relative; min-height: 100vh; }

  /* BG */
  .bg-layer {
    position: fixed; inset: 0; z-index: 0; pointer-events: none; overflow: hidden;
  }
  .orb {
    position: absolute; border-radius: 50%; filter: blur(80px); opacity: 0.35;
    animation: orb-float 8s ease-in-out infinite alternate;
  }
  .orb1 { width: 500px; height: 500px; background: radial-gradient(circle, #0a2a6e, transparent); top: -150px; left: -100px; }
  .orb2 { width: 400px; height: 400px; background: radial-gradient(circle, #7c3aed44, transparent); bottom: 10%; right: -80px; animation-delay: 3s; }
  .orb3 { width: 300px; height: 300px; background: radial-gradient(circle, #00d4ff22, transparent); top: 50%; left: 30%; animation-delay: 6s; }
  .grid-overlay {
    position: absolute; inset: 0;
    background-image: linear-gradient(rgba(0,212,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.04) 1px, transparent 1px);
    background-size: 60px 60px;
  }
  @keyframes orb-float { from { transform: translateY(0) scale(1); } to { transform: translateY(-30px) scale(1.05); } }

  /* NAV */
  .nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    display: flex; align-items: center; justify-content: space-between;
    padding: 20px 60px;
    transition: all 0.3s;
  }
  .nav--scrolled {
    background: rgba(5, 11, 20, 0.9);
    backdrop-filter: blur(16px);
    border-bottom: 1px solid var(--border);
    padding: 14px 60px;
  }
  .nav__brand { display: flex; align-items: center; gap: 10px; }
  .nav__logo {
    width: 38px; height: 38px; border-radius: 10px;
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    display: flex; align-items: center; justify-content: center;
    font-family: 'Syne', sans-serif; font-weight: 800; font-size: 14px; color: #fff;
    box-shadow: 0 0 16px rgba(0,212,255,0.4);
  }
  .nav__name { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 18px; color: var(--text); }
  .nav__links { display: flex; gap: 6px; list-style: none; }
  .nav__link {
    background: none; border: none; cursor: pointer;
    color: var(--text2); font-family: 'DM Sans', sans-serif; font-size: 14px;
    padding: 8px 16px; border-radius: 20px; transition: all 0.2s;
  }
  .nav__link:hover { color: var(--accent); background: rgba(0,212,255,0.08); }
  .nav__link--active { color: var(--accent); background: rgba(0,212,255,0.12); font-weight: 500; }

  .nav__burger { display: none; flex-direction: column; gap: 5px; background: none; border: none; cursor: pointer; padding: 4px; }
  .nav__burger span { display: block; width: 22px; height: 2px; background: var(--text); border-radius: 2px; transition: 0.3s; }
  .mobile-menu {
    position: absolute; top: 100%; left: 0; right: 0;
    background: rgba(5,11,20,0.97); backdrop-filter: blur(20px);
    border-bottom: 1px solid var(--border);
    display: flex; flex-direction: column; padding: 16px 0;
  }
  .mobile-menu__link {
    background: none; border: none; color: var(--text); font-family: 'DM Sans', sans-serif;
    font-size: 15px; padding: 12px 40px; text-align: left; cursor: pointer;
    transition: 0.2s;
  }
  .mobile-menu__link:hover { color: var(--accent); background: rgba(0,212,255,0.06); }

  /* HERO */
  .hero {
    position: relative; z-index: 1;
    min-height: 100vh; display: flex; align-items: center;
    padding: 120px 60px 60px;
    gap: 60px;
  }
  .hero__content { flex: 1; max-width: 600px; }
  .hero__badge {
    display: inline-flex; align-items: center; gap: 8px;
    background: rgba(0,212,255,0.1); border: 1px solid rgba(0,212,255,0.25);
    color: var(--accent); font-size: 13px; padding: 8px 16px; border-radius: 20px;
    margin-bottom: 24px; animation: fade-up 0.6s ease both;
  }
  .hero__title {
    font-family: 'Syne', sans-serif; font-size: clamp(36px, 6vw, 68px); font-weight: 800;
    line-height: 1.1; color: var(--text); margin-bottom: 16px;
    animation: fade-up 0.6s ease 0.1s both;
  }
  .hero__name {
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
  }
  .hero__role {
    font-family: 'Syne', sans-serif; font-size: clamp(18px, 3vw, 28px); font-weight: 600;
    color: var(--accent3); margin-bottom: 20px; min-height: 40px;
    animation: fade-up 0.6s ease 0.2s both;
  }
  .cursor { animation: blink 0.8s step-end infinite; color: var(--accent); }
  @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }

  .hero__desc { color: var(--text2); font-size: 16px; margin-bottom: 32px; animation: fade-up 0.6s ease 0.3s both; }
  .hero__actions { display: flex; gap: 16px; flex-wrap: wrap; margin-bottom: 28px; animation: fade-up 0.6s ease 0.4s both; }
  .hero__socials { display: flex; gap: 12px; flex-wrap: wrap; animation: fade-up 0.6s ease 0.5s both; }
  .social-pill {
    background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1);
    color: var(--text2); padding: 8px 16px; border-radius: 20px; font-size: 13px;
    text-decoration: none; transition: 0.2s;
  }
  .social-pill:hover { border-color: var(--accent); color: var(--accent); }

  /* Buttons */
  .btn {
    padding: 13px 28px; border-radius: 10px; font-family: 'DM Sans', sans-serif;
    font-weight: 500; font-size: 15px; cursor: pointer; border: none; transition: all 0.25s;
  }
  .btn--primary {
    background: linear-gradient(135deg, var(--accent), #0099cc);
    color: var(--bg); box-shadow: 0 4px 20px rgba(0,212,255,0.35);
  }
  .btn--primary:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(0,212,255,0.5); }
  .btn--outline {
    background: transparent; color: var(--text);
    border: 1.5px solid rgba(255,255,255,0.2);
  }
  .btn--outline:hover { border-color: var(--accent); color: var(--accent); background: rgba(0,212,255,0.07); }
  .btn--full { width: 100%; }

  /* Hero visual */
  .hero__visual {
    flex: 0 0 380px; display: flex; align-items: center; justify-content: center;
    position: relative; height: 380px;
    animation: fade-up 0.8s ease 0.4s both;
  }
  .avatar-ring { position: relative; display: flex; align-items: center; justify-content: center; }
  .avatar {
    width: 160px; height: 160px; border-radius: 50%;
    background: linear-gradient(135deg, var(--accent2), var(--accent));
    display: flex; align-items: center; justify-content: center;
    font-family: 'Syne', sans-serif; font-weight: 800; font-size: 48px; color: #fff;
    box-shadow: 0 0 60px rgba(0,212,255,0.4); z-index: 2; position: relative;
  }
  .ring {
    position: absolute; border-radius: 50%; border: 1.5px solid;
    animation: spin 10s linear infinite;
  }
  .ring1 { width: 220px; height: 220px; border-color: rgba(0,212,255,0.3); }
  .ring2 { width: 290px; height: 290px; border-color: rgba(124,58,237,0.2); animation-direction: reverse; animation-duration: 16s; }
  @keyframes spin { from{transform:rotate(0)} to{transform:rotate(360deg)} }

  .floating-tag {
    position: absolute; background: var(--card); border: 1px solid var(--border);
    backdrop-filter: blur(10px); padding: 8px 14px; border-radius: 10px;
    font-size: 13px; font-weight: 500; color: var(--text);
    animation: float 4s ease-in-out infinite alternate;
    box-shadow: var(--glow);
  }
  .tag1 { top: 20px; right: 10px; animation-delay: 0s; }
  .tag2 { bottom: 40px; left: 0; animation-delay: 1.5s; }
  .tag3 { top: 50%; right: -10px; animation-delay: 3s; }
  @keyframes float { from{transform:translateY(0)} to{transform:translateY(-12px)} }

  /* SECTIONS */
  .section { position: relative; z-index: 1; padding: 100px 60px; }
  .section__inner { max-width: 1100px; margin: 0 auto; }
  .section__label { color: var(--accent); font-size: 13px; font-weight: 500; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 12px; }
  .section__title {
    font-family: 'Syne', sans-serif; font-size: clamp(32px, 5vw, 52px); font-weight: 800;
    line-height: 1.15; margin-bottom: 56px; color: var(--text);
  }
  .section__title span { color: var(--accent); }

  /* ABOUT */
  .about { background: linear-gradient(180deg, transparent, rgba(10,22,40,0.5), transparent); }
  .about__grid { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: start; }
  .about__card--main {
    background: var(--card); border: 1px solid var(--border);
    border-radius: 20px; padding: 36px; backdrop-filter: blur(12px);
  }
  .about__card--main p { color: var(--text2); margin-bottom: 16px; font-size: 15px; }
  .about__card--main p:last-child { margin-bottom: 0; }
  .about__card--main strong { color: var(--accent); font-weight: 500; }
  .about__facts { display: flex; flex-direction: column; gap: 16px; }
  .fact-card {
    background: var(--card); border: 1px solid var(--border);
    border-radius: 16px; padding: 20px 24px;
    display: flex; align-items: flex-start; gap: 16px;
    backdrop-filter: blur(10px); transition: 0.3s;
  }
  .fact-card:hover { border-color: rgba(0,212,255,0.4); transform: translateX(4px); }
  .fact-icon { font-size: 24px; flex-shrink: 0; }
  .fact-label { font-size: 11px; color: var(--accent); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 4px; }
  .fact-value { font-size: 14px; color: var(--text); font-weight: 500; }

  /* SKILLS */
  .skills { }
  .skills__grid {
    display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: 16px; margin-bottom: 48px;
  }
  .skill-card {
    background: var(--card); border: 1px solid var(--border);
    border-radius: 16px; padding: 24px 16px; text-align: center;
    backdrop-filter: blur(10px); transition: all 0.3s;
    animation: fade-up 0.5s ease both;
  }
  .skill-card:hover { border-color: var(--accent); transform: translateY(-6px); box-shadow: var(--glow); }
  .skill-card__icon { font-size: 32px; margin-bottom: 10px; }
  .skill-card__name { font-size: 13px; font-weight: 600; color: var(--text); margin-bottom: 4px; }
  .skill-card__cat { font-size: 11px; color: var(--accent); }

  .skills__bars { display: flex; flex-direction: column; gap: 20px; }
  .bar-item { }
  .bar-label { display: flex; justify-content: space-between; font-size: 13px; color: var(--text2); margin-bottom: 8px; }
  .bar-track { height: 8px; background: rgba(255,255,255,0.07); border-radius: 99px; overflow: hidden; }
  .bar-fill {
    height: 100%; width: var(--pct);
    background: linear-gradient(90deg, var(--accent2), var(--accent));
    border-radius: 99px;
    animation: bar-grow 1.2s ease both;
  }
  @keyframes bar-grow { from{width:0} to{width:var(--pct)} }

  /* PROJECTS */
  .projects { background: linear-gradient(180deg, transparent, rgba(10,22,40,0.5), transparent); }
  .project-showcase { }
  .project-card--featured {
    background: var(--card); border: 1px solid var(--border);
    border-radius: 24px; padding: 48px; backdrop-filter: blur(12px);
    display: grid; grid-template-columns: 1fr 1.5fr; gap: 48px; align-items: center;
    position: relative; overflow: hidden;
  }
  .project-card--featured::before {
    content: ''; position: absolute; inset: 0;
    background: linear-gradient(135deg, rgba(0,212,255,0.04) 0%, rgba(124,58,237,0.04) 100%);
    pointer-events: none;
  }
  .project-card__badge {
    position: absolute; top: 24px; right: 24px;
    background: linear-gradient(135deg, var(--accent3), #f97316);
    color: #fff; font-size: 11px; font-weight: 600;
    padding: 6px 14px; border-radius: 20px; letter-spacing: 0.5px;
  }
  .project-card__visual {
    display: flex; align-items: center; justify-content: center;
    background: linear-gradient(135deg, rgba(0,212,255,0.06), rgba(124,58,237,0.06));
    border: 1px solid var(--border); border-radius: 20px;
    height: 260px; font-size: 13px;
  }
  .iot-anim { text-align: center; }
  .iot-car { font-size: 64px; display: block; margin-bottom: 12px; animation: float 3s ease-in-out infinite alternate; }
  .iot-temp, .iot-window, .iot-arrows {
    display: inline-block; background: rgba(0,212,255,0.12); border: 1px solid rgba(0,212,255,0.25);
    color: var(--accent); font-size: 12px; padding: 5px 12px; border-radius: 8px; margin: 4px;
  }
  .project-card__title {
    font-family: 'Syne', sans-serif; font-size: 26px; font-weight: 800;
    color: var(--text); margin-bottom: 16px; line-height: 1.25;
  }
  .project-card__desc { color: var(--text2); font-size: 15px; margin-bottom: 24px; }
  .project-card__tags { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 24px; }
  .tag {
    background: rgba(0,212,255,0.1); border: 1px solid rgba(0,212,255,0.2);
    color: var(--accent); font-size: 12px; padding: 5px 12px; border-radius: 20px;
  }
  .project-card__highlights { display: flex; flex-direction: column; gap: 10px; }
  .highlight { display: flex; align-items: center; gap: 10px; color: var(--text2); font-size: 14px; }
  .highlight__icon { font-size: 18px; }

  /* CONTACT */
  .contact__grid { display: grid; grid-template-columns: 1fr 1.2fr; gap: 48px; }
  .contact__intro { color: var(--text2); font-size: 15px; margin-bottom: 32px; }
  .contact__items { display: flex; flex-direction: column; gap: 16px; }
  .contact-item {
    display: flex; align-items: flex-start; gap: 16px;
    background: var(--card); border: 1px solid var(--border);
    border-radius: 16px; padding: 18px 22px;
    text-decoration: none; transition: 0.3s;
  }
  .contact-item:hover { border-color: rgba(0,212,255,0.4); transform: translateX(4px); }
  .contact-item__icon { font-size: 22px; flex-shrink: 0; }
  .contact-item__label { font-size: 11px; color: var(--accent); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 3px; }
  .contact-item__value { font-size: 14px; color: var(--text); font-weight: 500; }

  .contact__form {
    background: var(--card); border: 1px solid var(--border);
    border-radius: 20px; padding: 40px; backdrop-filter: blur(12px);
    display: flex; flex-direction: column; gap: 20px;
  }
  .form-group { display: flex; flex-direction: column; gap: 8px; }
  .form-group label { font-size: 13px; color: var(--text2); font-weight: 500; }
  .form-group input, .form-group textarea {
    background: rgba(255,255,255,0.04); border: 1.5px solid rgba(255,255,255,0.1);
    border-radius: 10px; padding: 12px 16px; color: var(--text);
    font-family: 'DM Sans', sans-serif; font-size: 14px; outline: none;
    transition: 0.25s; resize: vertical;
  }
  .form-group input:focus, .form-group textarea:focus {
    border-color: var(--accent); background: rgba(0,212,255,0.04);
  }
  .form-group input::placeholder, .form-group textarea::placeholder { color: rgba(255,255,255,0.2); }

  /* FOOTER */
  .footer {
    position: relative; z-index: 1; text-align: center;
    padding: 48px 60px;
    border-top: 1px solid var(--border);
    background: rgba(5,11,20,0.8);
  }
  .footer__brand { font-family: 'Syne', sans-serif; font-size: 22px; font-weight: 800; color: var(--accent); margin-bottom: 8px; }
  .footer__copy { color: var(--text2); font-size: 13px; margin-bottom: 4px; }
  .footer__sub { color: rgba(138,180,212,0.5); font-size: 12px; }

  @keyframes fade-up {
    from { opacity: 0; transform: translateY(24px); }
    to { opacity: 1; transform: translateY(0); }
  }

  /* Responsive */
  @media (max-width: 900px) {
    .nav { padding: 16px 24px; }
    .nav--scrolled { padding: 12px 24px; }
    .nav__links { display: none; }
    .nav__burger { display: flex; }
    .hero { padding: 100px 24px 60px; flex-direction: column; text-align: center; }
    .hero__visual { flex: none; width: 280px; height: 280px; }
    .hero__actions { justify-content: center; }
    .hero__socials { justify-content: center; }
    .section { padding: 70px 24px; }
    .about__grid { grid-template-columns: 1fr; }
    .project-card--featured { grid-template-columns: 1fr; }
    .contact__grid { grid-template-columns: 1fr; }
    .footer { padding: 40px 24px; }
  }
`;
