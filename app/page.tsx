"use client";

import { MotionConfig, motion, useScroll, useTransform } from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  MapPin,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

const navItems = ["About", "Experience", "Projects", "Skills", "Education", "Contact"];

const experience = [
  {
    period: "Aug 2026 — Present",
    role: "Software Engineer",
    company: "eWorkplace Apps India Pvt. Ltd.",
    location: "Indore, India",
  },
  {
    period: "Jun 2023 — Aug 2026",
    role: ".NET Developer",
    company: "Silver Touch Technologies Ltd.",
    location: "Ahmedabad, India",
    points: [
      "Developed ASP.NET Core applications and REST APIs for vendor, sales, and inventory workflows.",
      "Reduced manual processing by 40% through API automation and SAP-integrated workflows.",
      "Optimized PostgreSQL and SQL Server queries and integrated RabbitMQ for asynchronous processing.",
    ],
  },
];

const projects = [
  {
    number: "01",
    title: "AQI Intelligence Platform",
    type: "IEEE GSCon 2027 · Accepted",
    description:
      "M.Tech AI/ML project for hyper-local AQI forecasting and pollution source attribution. Its explainable multimodal research framework was accepted at IEEE GSCon 2027 (Paper ID 815).",
    stack: ["Python", "FastAPI", "XGBoost", "CatBoost", "SHAP", "LIME", "Conformal Prediction"],
    link: "https://129-225-94-221.sslip.io/",
  },
  {
    number: "02",
    title: "Driving Licence Printing Solution",
    type: "Government of Uttar Pradesh",
    description:
      "I developed secure web and desktop functionality for driving-licence validation, approval, issuance, and high-volume printing.",
    stack: ["ASP.NET Core", "C#", "SQL Server", "WinForms"],
  },
  {
    number: "03",
    title: "SAP Vendor & Customer Portals",
    type: "Enterprise",
    description:
      "Role-based vendor onboarding and sales workflows with automated SAP synchronization and consistent business data.",
    stack: [".NET Core", "SAP Business One", "SAP HANA", "PostgreSQL"],
  },
];

const skillGroups = [
  ["Backend", "C#", "ASP.NET Core", "ASP.NET MVC", "REST APIs", "Entity Framework"],
  ["Data", "SQL Server", "PostgreSQL", "Redis", "SAP HANA", "TimescaleDB"],
  ["Integration", "RabbitMQ", "SAP Business One", "SAP DI API", "Service Layer", "Microservices"],
  ["Frontend", "JavaScript", "jQuery", "Bootstrap", "React.js", "Next.js"],
  ["AI / ML", "Python", "FastAPI", "XGBoost", "SHAP", "LIME"],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [emailNotice, setEmailNotice] = useState("");
  const [emailNoticeType, setEmailNoticeType] = useState<"success" | "error" | "">("");
  const [isSending, setIsSending] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("light");
  const [themeLoaded, setThemeLoaded] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, 70]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    if (savedTheme === "light" || savedTheme === "dark") setTheme(savedTheme);
    setThemeLoaded(true);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!themeLoaded) return;
    window.localStorage.setItem("portfolio-theme", theme);
    document.documentElement.dataset.theme = theme;
  }, [theme, themeLoaded]);

  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const handleContactSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setIsSending(true);
    setEmailNoticeType("");
    setEmailNotice("Sending your message...");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
          website: formData.get("website"),
        }),
      });
      const result: unknown = await response.json();
      if (!response.ok) {
        const errorMessage =
          typeof result === "object" &&
          result !== null &&
          "error" in result &&
          typeof result.error === "string"
            ? result.error
            : "Your message could not be sent. Please try again.";
        throw new Error(errorMessage);
      }

      form.reset();
      setEmailNotice("Thanks! Your message has been sent.");
      setEmailNoticeType("success");
    } catch (error) {
      setEmailNotice(
        error instanceof Error
          ? error.message
          : "Your message could not be sent. Please try again.",
      );
      setEmailNoticeType("error");
    } finally {
      setIsSending(false);
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("yogeshhingway3721@gmail.com");
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setEmailNotice("Copy was unavailable here. Email me at yogeshhingway3721@gmail.com.");
      setEmailNoticeType("error");
    }
  };

  const toggleTheme = () => setTheme((current) => current === "dark" ? "light" : "dark");

  return (
    <MotionConfig reducedMotion="user">
    <main>
      <motion.div
        className="progress"
        style={{ scaleX: scrollYProgress }}
        aria-hidden="true"
      />

      <nav className={scrolled ? "nav nav-scrolled" : "nav"} aria-label="Main navigation">
        <button className="brand" onClick={() => scrollTo("Top")} aria-label="Back to top">
          YH<span>.</span>
        </button>
        <div className="nav-links">
          {navItems.map((item) => (
            <button key={item} onClick={() => scrollTo(item)}>
              {item}
            </button>
          ))}
        </div>
        <div className="nav-actions">
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <a className="nav-resume" href="/Yogesh_Hingway_Resume.pdf" download>
            Resume <Download size={15} />
          </a>
        </div>
        <button
          className="menu-button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {menuOpen && (
        <motion.div
          className="mobile-menu"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {navItems.map((item) => (
            <button key={item} onClick={() => scrollTo(item)}>
              {item}
            </button>
          ))}
          <button className="mobile-theme" onClick={toggleTheme}>
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            Switch to {theme === "dark" ? "light" : "dark"} theme
          </button>
          <a className="nav-resume" href="/Yogesh_Hingway_Resume.pdf" download>
            Resume <Download size={15} />
          </a>
        </motion.div>
      )}

      <section className="hero" id="top">
        <motion.div className="hero-inner" style={{ y: heroY }}>
          <div className="hero-copy">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="availability"
            >
              <span /> INDORE, INDIA <i /> OPEN TO NEW ROLES
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.08 }}
            >
              Yogesh
              <br />
              <em>Hingway.</em>
            </motion.h1>
            <p className="hero-role">Software Engineer <span>/</span> Software &amp; AI/ML</p>
            <motion.div
              className="hero-bottom"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.18 }}
            >
              <p>
                I build software across backend systems and web applications, and I’m
                actively working on AI/ML projects and research. My current research
                explores explainable, hyper-local air-quality forecasting.
              </p>
            </motion.div>
            <div className="hero-links">
              <button className="primary-link" onClick={() => scrollTo("Projects")}>
                Selected work <ArrowDown size={16} />
              </button>
              <button className="quiet-link" onClick={() => scrollTo("Contact")}>
                Let’s talk <ArrowUpRight size={16} />
              </button>
            </div>
          </div>

          <motion.aside
            className="profile-sheet"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            aria-label="Professional profile"
          >
            <div className="sheet-heading">
              <span>PROFILE</span>
              <span>01 — 04</span>
            </div>
            <dl className="profile-facts">
              <div><dt>Currently</dt><dd>Software Engineer <small>eWorkplace Apps India</small></dd></div>
              <div><dt>Previously</dt><dd>.NET Developer <small>Silver Touch Technologies</small></dd></div>
              <div><dt>Current work</dt><dd>AI/ML projects &amp; research <small>Explainable, hyper-local AQI forecasting</small></dd></div>
              <div><dt>Experience</dt><dd>3+ years <small>Enterprise application development</small></dd></div>
            </dl>
            <div className="profile-stack">
              <span>C# / .NET</span>
              <span>Python / AI/ML</span>
              <span>SAP B1</span>
              <span>APIs &amp; web</span>
            </div>
            <a className="sheet-link" href="/Yogesh_Hingway_Resume.pdf" download>
              Download resume <Download size={15} />
            </a>
          </motion.aside>
        </motion.div>
      </section>

      <section className="section about" id="about">
        <div className="section-label">01 / About</div>
        <motion.div
          className="about-grid"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2>Engineering across software and AI.</h2>
          <div className="about-copy">
            <p>
              Software Engineer with 3+ years of professional experience building
              applications, APIs, data workflows, and integrations.
            </p>
            <p>
              My toolkit spans .NET, web technologies, databases, and Python-based ML.
              Alongside software engineering, I’m actively developing AI/ML projects
              and conducting research. My hyper-local AQI forecasting and pollution
              source attribution framework was accepted at IEEE GSCon 2027 (Paper ID
              815). ERP and SAP Business One are part of my enterprise experience.
            </p>
            <a className="text-link" href="mailto:yogeshhingway3721@gmail.com">
              Let’s work together <ArrowUpRight size={17} />
            </a>
          </div>
        </motion.div>
      </section>

      <section className="section experience" id="experience">
        <div className="section-label">02 / Experience</div>
        <h2 className="section-title">Career journey</h2>
        <div className="timeline">
          {experience.map((job, index) => (
            <motion.article
              className="timeline-row"
              key={job.role}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: index * 0.08 }}
            >
              <div className="timeline-period">{job.period}</div>
              <div className="timeline-main">
                <h3>{job.role}</h3>
                <p className="company">{job.company}</p>
                <p className="location"><MapPin size={14} /> {job.location}</p>
                {job.points && (
                  <ul>
                    {job.points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="section projects" id="projects">
        <div className="section-label">03 / Selected work</div>
        <h2 className="section-title">Projects &amp; impact</h2>
        <div className="project-list">
          {projects.map((project, index) => (
            <motion.article
              className="project-card"
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: index * 0.07 }}
              whileHover={{ y: -6 }}
            >
              <div className="project-head">
                <span>{project.number}</span>
                <span className="project-type">{project.type}</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              {project.link && (
                <a className="text-link" href={project.link} target="_blank" rel="noreferrer">
                  Visit live AQI portal <ArrowUpRight size={16} />
                </a>
              )}
              <div className="tags">
                {project.stack.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="section skills" id="skills">
        <div className="section-label">04 / Expertise</div>
        <h2 className="section-title">Technology toolbox</h2>
        <div className="skill-grid">
          {skillGroups.map(([title, ...skills], index) => (
            <motion.div
              className="skill-column"
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
            >
              <h3>{title}</h3>
              {skills.map((skill) => <span key={skill}>{skill}</span>)}
            </motion.div>
          ))}
        </div>
      </section>

      <section className="section education" id="education">
        <div className="section-label">05 / Education</div>
        <h2 className="section-title">Academic foundation</h2>
        <div className="education-grid">
          <article>
            <span>2024 — Present</span>
            <h3>M.Tech — Computer Science</h3>
            <p>Artificial Intelligence &amp; Machine Learning</p>
            <small>Technocrats Institute of Technology, Bhopal</small>
          </article>
          <article>
            <span>2019 — 2023</span>
            <h3>B.Tech — Electronics &amp; Communication</h3>
            <p>CGPA: 7.79 / 10</p>
            <small>Sagar Group of Institutions — SISTec GN</small>
          </article>
        </div>
      </section>

      <section className="contact" id="contact">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="section-label">06 / Contact</div>
          <h2>Have a project or opportunity?</h2>
          <p>Let’s build something dependable and impactful.</p>
          <form className="contact-form" onSubmit={handleContactSubmit}>
            <label>
              Your name
              <input name="name" autoComplete="name" maxLength={100} required />
            </label>
            <label>
              Your email
              <input name="email" type="email" autoComplete="email" maxLength={254} required />
            </label>
            <label className="message-field">
              Message
              <textarea name="message" rows={4} maxLength={5000} required />
            </label>
            <div className="honeypot" aria-hidden="true">
              <label>
                Leave this field blank
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <button className="contact-button" type="submit" disabled={isSending}>
              {isSending ? "Sending..." : "Send message"} {!isSending && <ArrowUpRight />}
            </button>
            <p
              className={`form-note${emailNoticeType ? ` form-note-${emailNoticeType}` : ""}`}
              role={emailNoticeType === "error" ? "alert" : "status"}
              aria-live={emailNoticeType === "error" ? "assertive" : "polite"}
            >
              {emailNotice || "Your message will be sent directly to my inbox."}
            </p>
          </form>
        </motion.div>
        <footer>
          <span>© 2026 Yogesh Hingway</span>
          <div>
            <a href="mailto:yogeshhingway3721@gmail.com" aria-label="Email"><Mail /></a>
            <a href="https://www.linkedin.com/in/yogeshhingway/" aria-label="LinkedIn" target="_blank" rel="noreferrer">in</a>
          </div>
          <div className="footer-actions">
            <button className="copy-email" onClick={copyEmail}>
              {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
              {copiedEmail ? "Copied" : "Copy email"}
            </button>
            <button onClick={() => scrollTo("Top")}>Back to top ↑</button>
          </div>
        </footer>
      </section>
    </main>
    </MotionConfig>
  );
}
