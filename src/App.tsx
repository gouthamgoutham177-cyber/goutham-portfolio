import { useEffect, useRef, useState } from 'react';

const projectImageFallback = `${import.meta.env.BASE_URL}assets/image-unavailable.svg`;

function handleProjectImageError(event: React.SyntheticEvent<HTMLImageElement>) {
  const image = event.currentTarget;
  if (image.dataset.fallbackApplied === 'true') return;

  image.dataset.fallbackApplied = 'true';
  image.src = projectImageFallback;
  image.alt = 'Project illustration unavailable';
}

function App() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const navLinks = [...page.querySelectorAll<HTMLAnchorElement>('.nav-links a[href^="#"]')];
    const sections = navLinks
      .map((link) => page.querySelector<HTMLElement>(link.getAttribute('href') ?? ''))
      .filter((section): section is HTMLElement => section !== null);
    const observers: IntersectionObserver[] = [];

    if ('IntersectionObserver' in window) {
      const sectionObserver = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          navLinks.forEach((link) => {
            if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
          });
        }
      }, { rootMargin: '-25% 0px -60% 0px' });
      sections.forEach((section) => sectionObserver.observe(section));
      observers.push(sectionObserver);

      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const revealItems = page.querySelectorAll<HTMLElement>(
          '.section-heading, .about-copy, .skill-card, .project-card, .experience-card, .education-item, .certification',
        );
        revealItems.forEach((item) => item.classList.add('reveal-on-scroll'));
        const revealObserver = new IntersectionObserver((entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.12 });
        revealItems.forEach((item) => revealObserver.observe(item));
        observers.push(revealObserver);
      }
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  return (
    <div ref={pageRef} onClick={(event) => {
      if ((event.target as HTMLElement).closest('.nav-links a')) setMenuOpen(false);
    }}>
  <a className="skip-link" href="#main">Skip to content</a>
  <header className="site-header">
    <nav className="nav container" aria-label="Main navigation">
      <a className="brand" href="#home" aria-label="Goutham, home">G<span>.</span></a>
      <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="nav-links" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} onClick={() => setMenuOpen((open) => !open)}><span></span><span></span><span></span></button>
      <div className={`nav-links${menuOpen ? ' is-open' : ''}`} id="nav-links">
        <a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#experience">Experience</a><a href="#education">Education</a><a className="nav-contact" href="#contact">Contact <span aria-hidden="true">&#8599;</span></a>
      </div>
    </nav>
  </header>
  <main id="main">
    <section className="hero section container" id="home">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot"></span> Aspiring Frontend Developer</p>
        <h1>Hi, I'm <span>Goutham.</span><br />Software Developer</h1>
        <p className="hero-description">B.Tech Information Technology graduate with hands-on experience in data analysis, reporting, and project development. Interested in software development, data, and building practical solutions.</p>
        <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <span aria-hidden="true">&#8595;</span></a><a className="text-link" href="#contact">Get in touch <span aria-hidden="true">&#8599;</span></a></div>
      </div>
      <div className="hero-visual">
        <div className="hero-graphic" aria-hidden="true">
          <div className="graphic-ring ring-back"></div>
          <div className="graphic-ring ring-front"></div>
          <div className="graphic-orbit"><span></span></div>
          <div className="graphic-monogram">G<span>.</span></div>
          <div className="graphic-label"><span className="portrait-status"></span><span><strong>Goutham Ramasamy</strong><small>Software Developer</small></span></div>
          <span className="graphic-spark spark-one">&#10033;</span><span className="graphic-spark spark-two">&#10022;</span>
        </div>
        <div className="float-note"><span>&#10033;</span> Always learning</div>
        <div className="shape shape-two" aria-hidden="true"></div>
      </div>
      <a className="scroll-cue" href="#about"><span></span> Scroll to explore</a>
    </section>

    <section className="section section-soft" id="about"><div className="container two-column"><div><p className="section-kicker">01 / A little about me</p><h2>Curious by nature.<br /><span>Developer in progress.</span></h2></div><div className="about-copy"><p>I am Goutham Ramasamy, an Information Technology graduate interested in software development, data analysis, and master data management. I have worked with data collection, cleaning, analysis, and business reporting, and enjoy building practical applications.</p><p>I am continuing to strengthen my technical skills and grow through hands-on projects.</p></div></div></section>

    <section className="section container" id="skills"><div className="section-heading"><div><p className="section-kicker">02 / What I work with</p><h2>Technical skills</h2></div><p className="section-intro">Tools and strengths from my resume and project work.</p></div>
      <div className="skills-grid">
        <article className="skill-card"><span className="skill-symbol">&lt;/&gt;</span><h3>Programming</h3><p>Java · Python (Basics) · SQL · React · Flask</p></article>
        <article className="skill-card"><span className="skill-symbol">01</span><h3>Data and reporting</h3><p>Data collection · Data cleaning · Data analysis · Report writing</p></article>
        <article className="skill-card"><span className="skill-symbol">02</span><h3>Tools</h3><p>MySQL · SQLite · Excel · Power BI · Word · PowerPoint · Master Data Management</p></article>
        <article className="skill-card"><span className="skill-symbol">03</span><h3>Ways of working</h3><p>Problem solving · Project coordination · Documentation · Team collaboration</p></article>
      </div>
    </section>

    <section className="section section-soft" id="projects"><div className="container"><div className="section-heading"><div><p className="section-kicker">03 / Things I've made</p><h2>Selected projects</h2></div><p className="section-intro">A few projects from my GitHub profile.</p></div>
      <div className="projects-grid">
        <article className="project-card"><div className="project-visual"><img src={`${import.meta.env.BASE_URL}assets/project-traffic.svg`} onError={handleProjectImageError} alt="Illustration of an emergency vehicle approaching a city traffic signal" /></div><div className="project-info"><span className="project-label">TRAFFIC SYSTEM</span><h3>Emergency Traffic Control System</h3><p>A traffic signal simulation with emergency override, live dashboard, event logging, and Supabase storage. The repository describes a foundation designed for future ML integrations.</p><div className="project-tags"><span>React</span><span>TypeScript</span><span>Supabase</span></div><a className="project-link" href="https://github.com/gouthamgoutham177-cyber/Traffic_Optimization" target="_blank" rel="noopener noreferrer">View repository <span aria-hidden="true">&#8599;</span></a></div></article>
        <article className="project-card"><div className="project-visual"><img src={`${import.meta.env.BASE_URL}assets/project-funnel.svg`} onError={handleProjectImageError} alt="Illustrated analytics dashboard with shopping funnel and sales charts" /></div><div className="project-info"><span className="project-label">DATA ANALYSIS</span><h3>E-commerce Funnel Analysis</h3><p>Used SQL and Power BI to explore shopping funnel drop-off and compare revenue across devices, channels, and regions.</p><div className="project-tags"><span>SQLite</span><span>SQL</span><span>Power BI</span></div><a className="project-link" href="https://github.com/gouthamgoutham177-cyber/online-shopping-Funnel-Analysis-Where-Do-Shoppers-Drop-Off" target="_blank" rel="noopener noreferrer">View repository <span aria-hidden="true">&#8599;</span></a></div></article>
        <article className="project-card"><div className="project-visual"><img src={`${import.meta.env.BASE_URL}assets/project-pdf-merger.svg`} onError={handleProjectImageError} alt="Two document pages combining into one PDF file" /></div><div className="project-info"><span className="project-label">PYTHON TOOL</span><h3>PDF Merger</h3><p>A Python tool for combining PDF files from a selected folder and choosing where to save the merged document.</p><div className="project-tags"><span>Python</span><span>Utility</span></div><a className="project-link" href="https://github.com/gouthamgoutham177-cyber/PDF-Merger-A-Python-Tool-for-Combining-PDF-File" target="_blank" rel="noopener noreferrer">View repository <span aria-hidden="true">&#8599;</span></a></div></article>
        <article className="project-card"><div className="project-visual"><img src={`${import.meta.env.BASE_URL}assets/project-number-game.svg`} onError={handleProjectImageError} alt="Colorful number guessing game illustration with dice and a mystery number" /></div><div className="project-info"><span className="project-label">PYTHON GAME</span><h3>Number Guessing Game</h3><p>A command-line game with three difficulty levels, higher-or-lower hints, and a limited number of guesses.</p><div className="project-tags"><span>Python</span><span>CLI</span></div><a className="project-link" href="https://github.com/gouthamgoutham177-cyber/number-guessing-game-with-levels" target="_blank" rel="noopener noreferrer">View repository <span aria-hidden="true">&#8599;</span></a></div></article>
      </div>
    </div></section>

    <section className="section" id="experience"><div className="container"><div className="section-heading"><div><p className="section-kicker">04 / Professional experience</p><h2>Experience</h2></div><p className="section-intro">Internship experience in data and business analysis.</p></div>
      <article className="experience-card"><div className="experience-date">JUL - AUG<br />2025</div><div><p className="education-type">Internship</p><h3>Data and Business Analysis Intern</h3><p className="experience-company">Fantasy Solution</p><ul><li>Collected, cleaned, and analyzed datasets to support reporting and project decisions.</li><li>Prepared analytical reports and documentation to help track progress and plan next steps.</li><li>Worked with cross-functional teammates to complete deliverables on schedule.</li></ul></div></article>
    </div></section>

    <section className="section section-soft" id="education"><div className="container"><div className="section-heading"><div><p className="section-kicker">05 / My background</p><h2>Education</h2></div><p className="section-intro">The studies that shaped my technical foundation.</p></div>
      <div className="education-list">
        <article className="education-item"><div className="education-year">2026</div><div className="education-marker"><span></span></div><div className="education-details"><p className="education-type">Bachelor's degree</p><h3>B.Tech Information Technology</h3><p>University College of Engineering, Tiruchirappalli (Anna University)</p></div><span className="education-number">01</span></article>
        <article className="education-item"><div className="education-year">2023</div><div className="education-marker"><span></span></div><div className="education-details"><p className="education-type">Diploma</p><h3>Diploma in Mechanical Engineering</h3><p>Alagappa Polytechnic College, Karaikudi, Tamil Nadu | 80%</p></div><span className="education-number">02</span></article>
        <article className="education-item"><div className="education-year">2020</div><div className="education-marker"><span></span></div><div className="education-details"><p className="education-type">Secondary school</p><h3>SSLC - Class X</h3><p>Tamil Nadu State Board | 72.6%</p></div><span className="education-number">03</span></article>
      </div>
      <div className="certification"><div><p className="education-type">Certification</p><h3>Master Data Management for Beginners</h3><p>TCS iON | July 2026</p></div><span className="cert-mark">&#10003;</span></div>
      <p className="languages"><strong>Language</strong> English | Read, write, speak</p>
    </div></section>

    <section className="section contact-section" id="contact"><div className="container contact-inner"><p className="section-kicker">06 / Let's connect</p><h2>Have a good opportunity<br />or idea in mind?</h2><p className="contact-copy">Feel free to reach out by email or explore more of my work on GitHub.</p><a className="button button-light" href="mailto:itgoutham555@gmail.com">itgoutham555@gmail.com <span aria-hidden="true">&#8599;</span></a><a className="github-contact" href="https://github.com/gouthamgoutham177-cyber" target="_blank" rel="noopener noreferrer">GitHub profile &#8599;</a></div><div className="contact-orbit orbit-one"></div><div className="contact-orbit orbit-two"></div></section>
  </main>
  <footer className="footer"><div className="container footer-inner"><a className="brand footer-brand" href="#home">G<span>.</span></a><p>Designed and built by Goutham.</p><p>&copy; <span id="year">{new Date().getFullYear()}</span> Goutham. All rights reserved.</p><a className="back-top" href="#home">Back to top &#8593;</a></div></footer>

    </div>
  );
}

export default App;



