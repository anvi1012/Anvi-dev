import React from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight, Github, Linkedin, Mail, Download, Menu, X,
  Code2, Server, Database, Sparkles, Terminal, ExternalLink
} from "lucide-react";
import { useState } from "react";

const skills = [
  { title: "Languages", items: ["Python", "JavaScript", "C++", "SQL"], icon: Code2 },
  { title: "Frontend", items: ["React.js", "HTML", "CSS", "Vite"], icon: Terminal },
  { title: "Backend", items: ["Django", "DRF", "Node.js", "Express.js", "REST APIs"], icon: Server },
  { title: "Data & Infra", items: ["PostgreSQL", "MongoDB", "Redis", "Celery", "Git"], icon: Database },
  { title: "AI / Automation", items: ["GenAI", "LLM APIs", "Automation", "MCP"], icon: Sparkles }
];

const projects = [
  {
    title: "TradeRisk",
    label: "TRADER RISK DASHBOARD",
    description:
      "A risk and performance dashboard that turns trading activity into actionable metrics such as P&L, win rate, drawdown, daily loss remaining and risk status.",
    stack: ["React", "Python", "Django", "PostgreSQL", "REST APIs"],
    number: "01",
    accent: "cyan"
  },
  {
    title: "JobSphere",
    label: "AI-POWERED JOB PLATFORM",
    description:
      "A full-stack job platform with authentication, recruiter workflows, job discovery and GenAI-driven features designed around a real hiring workflow.",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT", "GenAI"],
    number: "02",
    accent: "violet"
  },
  {
    title: "Payment Gateway",
    label: "BACKEND / PRODUCTION EXPERIENCE",
    description:
      "Backend development for a payment gateway product, including API-driven workflows and server-side business logic using Django.",
    stack: ["Python", "Django", "REST APIs", "SQL"],
    number: "03",
    accent: "green"
  },
  {
    title: "Automation Platform",
    label: "DATA + AUDIO AUTOMATION",
    description:
      "An automation-focused application for processing uploaded data and audio, connecting file workflows, database operations and backend processing.",
    stack: ["Python", "Flask", "SQLite", "Pandas", "FFmpeg"],
    number: "04",
    accent: "orange"
  }
];

const experience = [
  {
    date: "Software Development",
    role: "Software Developer / Backend Engineer",
    company: "Staar Payout",
    text:
      "Worked on a payment gateway product with a Python/Django backend, building API-driven functionality and backend workflows."
  },
  {
    date: "Full-Stack Development",
    role: "Independent Projects",
    company: "React • Node • Django",
    text:
      "Built and iterated on full-stack applications including authentication, dashboards, REST APIs, database integration and recruiter/user workflows."
  },
  {
    date: "Current Focus",
    role: "Full-Stack + AI Engineering",
    company: "Building & Learning",
    text:
      "Expanding from conventional full-stack development into GenAI, automation and agentic AI while strengthening DSA and software engineering fundamentals."
  }
];

function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Experience", "#experience"],
    ["Contact", "#contact"]
  ];

  return (
    <header className="navbar">
      <a href="#home" className="logo">ANVESHA</a>

      <nav className={open ? "nav-links open" : "nav-links"}>
        {links.map(([name, href]) => (
          <a key={name} href={href} onClick={() => setOpen(false)}>{name}</a>
        ))}
      </nav>

      <div className="nav-actions">
        <a className="nav-resume" href="/resume.pdf" download>
          Resume <Download size={15} />
        </a>
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="hero section">
      <div className="hero-grid" />
      <div className="hero-content">
        <motion.div
          className="eyebrow"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
        >
          <span className="status-dot" />
          OPEN TO SOFTWARE ENGINEERING OPPORTUNITIES
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .75, delay: .1 }}
        >
          I build software<br />
          <span>that solves problems.</span>
        </motion.h1>

        <motion.p
          className="hero-copy"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .7, delay: .2 }}
        >
          Software Developer focused on backend and full-stack development,
          building APIs, dashboards, automation workflows and AI-powered applications.
        </motion.p>

        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .7, delay: .3 }}
        >
          <a className="btn primary" href="#projects">
            View my work <ArrowUpRight size={18} />
          </a>
          <a className="btn secondary" href="#contact">
            Let's connect
          </a>
        </motion.div>

        <motion.div
          className="socials"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .6 }}
        >
          <a href="https://github.com/" target="_blank" rel="noreferrer"><Github size={18} /></a>
          <a href="https://linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={18} /></a>
          <a href="mailto:your.email@example.com"><Mail size={18} /></a>
        </motion.div>
      </div>

      <motion.div
        className="hero-terminal"
        initial={{ opacity: 0, scale: .94, x: 25 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: .8, delay: .25 }}
      >
        <div className="terminal-top">
          <div><i /><i /><i /></div>
          <span>developer.js</span>
        </div>
        <pre><code>{`const developer = {
  name: "Anvesha",
  role: "Software Developer",

  stack: [
    "Python",
    "React",
    "Node.js",
    "Django"
  ],

  building: [
    "Full-Stack Apps",
    "AI Systems",
    "Automation"
  ],

  mindset: "Build. Learn. Improve."
};`}</code></pre>
      </motion.div>

      <a href="#about" className="scroll-cue">SCROLL TO EXPLORE ↓</a>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section">
      <Reveal><div className="section-label">01 — ABOUT</div></Reveal>
      <div className="about-grid">
        <Reveal>
          <h2 className="section-title">More than just<br /><span>code.</span></h2>
        </Reveal>
        <Reveal delay={.12}>
          <div className="about-text">
            <p>
              I'm a Software Developer who enjoys understanding how products work
              from the backend all the way to the interface users interact with.
            </p>
            <p>
              My experience spans Python/Django backend development, React and
              Node.js applications, databases, REST APIs and automation. I'm now
              pushing further into GenAI and agentic systems while continuing to
              strengthen my core software engineering skills.
            </p>
            <p>
              I care about writing practical software, understanding the systems
              behind it, and continuously improving how I build.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <Reveal><div className="section-label">02 — TOOLKIT</div></Reveal>
      <Reveal delay={.08}>
        <h2 className="section-title">Tools I use to<br /><span>build things.</span></h2>
      </Reveal>

      <div className="skills-grid">
        {skills.map((skill, index) => {
          const Icon = skill.icon;
          return (
            <Reveal delay={index * .06} key={skill.title}>
              <div className="skill-card">
                <Icon size={21} />
                <h3>{skill.title}</h3>
                <div className="skill-tags">
                  {skill.items.map(item => <span key={item}>{item}</span>)}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="section">
      <Reveal><div className="section-label">03 — SELECTED WORK</div></Reveal>
      <div className="projects-heading">
        <Reveal><h2 className="section-title">Things I've<br /><span>been building.</span></h2></Reveal>
        <Reveal delay={.1}><p>Projects focused on real workflows, useful products and learning by building.</p></Reveal>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <Reveal key={project.title} delay={index * .07}>
            <article className={`project-card ${project.accent}`}>
              <div className="project-top">
                <ArrowUpRight size={22} />
              </div>
              <div className="project-content">
                <span className="project-label">{project.label}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-stack">
                  {project.stack.map(item => <span key={item}>{item}</span>)}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section experience-section">
      <Reveal><div className="section-label">04 — EXPERIENCE</div></Reveal>
      <Reveal delay={.08}>
        <h2 className="section-title">Where I've<br /><span>been growing.</span></h2>
      </Reveal>

      <div className="timeline">
        {experience.map((item, index) => (
          <Reveal delay={index * .1} key={item.role}>
            <div className="timeline-item">
              <div className="timeline-marker">{String(index + 1).padStart(2, "0")}</div>
              <div className="timeline-date">{item.date}</div>
              <div className="timeline-main">
                <h3>{item.role}</h3>
                <span>{item.company}</span>
                <p>{item.text}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <Reveal>
        <div className="contact-card">
          <div className="section-label">05 — CONTACT</div>
          <h2>Let's build something<br /><span>worth talking about.</span></h2>
          <p>
            I'm interested in software engineering opportunities, challenging
            projects and teams building useful products.
          </p>

          <div className="contact-actions">
            <a className="btn primary" href="mailto:your.email@example.com">
              Send me an email <Mail size={18} />
            </a>
            <a className="btn secondary" href="https://linkedin.com/" target="_blank" rel="noreferrer">
              LinkedIn <ExternalLink size={17} />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <span>© {new Date().getFullYear()} Anvi</span>
      <span>Designed & built with React.</span>
      <a href="#home">BACK TO TOP ↑</a>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}