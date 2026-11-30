import React from "react";
import { createRoot } from "react-dom/client";
import GiftPage from "./Gift.jsx";
import "./styles.css";

const projects = [
  {
    n: "01",
    title: "Trade finance, Revamped.",
    type: "STATE BANK OF INDIA · ENTERPRISE BANKING",
    tone: "lime",
    mark: "↗",
    description:
      "Modernized Eximbill Enterprise and Customer Enterprise workflows with a clearer interface, role-based hierarchy, and integrated services.",
    stack: "Java · Spring Boot · React · Oracle SQL",
  },
  {
    n: "02",
    title: "A banking chatbot, built in-house.",
    type: "AI · REAL-TIME CUSTOMER SUPPORT",
    tone: "blue",
    mark: "✳",
    description:
      "Built a standalone AI-powered banking chatbot with real-time WebSocket communication to support customers and internal teams.",
    stack: "Java · React · REST APIs · WebSocket",
  },
  {
    n: "03",
    title: "One place for everyday tools.",
    type: "INTERNAL PRODUCTIVITY · WEB APP",
    tone: "peach",
    mark: "⌘",
    description:
      "Created a team productivity hub that brings frequently used tools and resources together, reducing repetitive work and operational errors.",
    stack: "JavaScript · React · Web technologies",
  },
];
const skills = [
  "AI",
  "Java",
  "JavaScript",
  "SQL / PL/SQL",
  "Spring Boot",
  "React.js",
  "JSP & Servlets",
  "REST APIs",
  "Oracle SQL",
  "IBM MQ",
  "Git & GitHub",
  "JIRA",
  "Agile / Scrum",
];
function Arrow({ diagonal = false }) {
  return <span aria-hidden="true">{diagonal ? "↗" : "→"}</span>;
}
function App() {
  const year = new Date().getFullYear();
  return (
    <>
      <header className="topbar">
        <a className="wordmark" href="#top" aria-label="Sairam home">
          SG<span>.</span>
        </a>
        <nav>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
          <a
  href="#art"
  onClick={() => {
    document.body.classList.add("show-art-splash");

    setTimeout(() => {
      document.body.classList.remove("show-art-splash");
    }, 1500);
  }}
>
  Art
</a>
        </nav>
        <a className="availability" href="#contact">
          <i /> ENTERPRISE FULL STACK
        </a>
      </header>
      <main id="top">
        <section className="hero wrap">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-line" /> FULL STACK DEVELOPER{" "}
              <span className="hero-dot">·</span> HYDERABAD, INDIA
            </div>
            <h1>
              Hey, I’m
              <br />
              <span>Sairam</span>
              <b className="period">.</b>
            </h1>
            <p className="intro">
              I build dependable banking products with Java, Spring Boot, and
              React—and help teams ship them with confidence.
            </p>
            <div className="hero-actions">
              <a className="button button-lime" href="#work">
                Explore my work <Arrow />
              </a>
              <a className="text-link" href="#experience">
                Experience <Arrow diagonal />
              </a>
            </div>
            <div className="hero-note">
              <span className="note-star">✳</span>
              <span>
                4+ YEARS IN ENTERPRISE SOFTWARE
                <br />
                TCS · STATE BANK OF INDIA
              </span>
            </div>
          </div>
          <div
            className="hero-art"
            aria-label="Abstract geometric illustration"
            role="img"
          >
            <div className="art-grid" />
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="sun" />
            <div className="art-sticker">
              JAVA
              <br />× REACT
              <br />× IMPACT<span>↘</span>
            </div>
            <div className="art-caption">
              BUILDING BANKING EXPERIENCES THAT WORK
            </div>
            <div className="art-index">SG / 2026</div>
          </div>
          <a className="scroll-cue" href="#work">
            <span /> SCROLL TO EXPLORE
          </a>
        </section>
        <section className="work-section" id="work">
          <div className="wrap">
            <div className="section-head">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-line" /> SELECTED WORK
                </div>
                <h2>
                  Built for <em>impact</em>
                </h2>
              </div>
              <p>
                Enterprise banking, useful automation,
                <br />
                and thoughtful full-stack engineering.
              </p>
            </div>
            <div className="project-grid">
              {projects.map((p) => (
                <article className={`project-card ${p.tone}`} key={p.n}>
                  <div className="project-top">
                    <span>PROJECT / {p.n}</span>
                    <span className="card-arrow">
                      <Arrow diagonal />
                    </span>
                  </div>
                  <div className="project-graphic">
                    <div className="graphic-ring" />
                    <span className="graphic-mark">{p.mark}</span>
                    <span className="graphic-chip">SG / {p.n}</span>
                  </div>
                  <div className="project-info">
                    <div>
                      <span className="project-type">{p.type}</span>
                      <h3>{p.title}</h3>
                      <p>{p.description}</p>
                      <span className="project-stack">{p.stack}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <p className="work-note">
              <span>✳</span> FROM COMPLEX WORKFLOWS TO SIMPLE, USEFUL
              EXPERIENCES.
            </p>
          </div>
        </section>
        <section className="about-section wrap" id="about">
          <div className="about-left">
            <div className="eyebrow">
              <span className="eyebrow-line" /> A LITTLE ABOUT ME
            </div>
            <h2>
              Engineer with
              <br />a <em>product</em>
              <br />
              mindset.
            </h2>
            <div className="about-number">
              01 <span> / PROFILE</span>
            </div>
          </div>
          <div className="about-right">
            <p className="about-lead">
              I’m Sairam Ganganaboina, an AI-first full stack developer working
              on enterprise banking applications at Tata Consultancy Services.
            </p>
            <p className="about-body">
              My work spans frontend and backend development, REST API
              integration, production support, and trade finance workflows for
              State Bank of India. I also lead Scrum ceremonies for a
              five-person team and mentor developers through code reviews and
              day-to-day problem solving.
            </p>
            <div className="skill-list">
              {skills.map((s, i) => (
                <span key={s}>
                  <small>{String(i + 1).padStart(2, "0")}</small>
                  {s}
                </span>
              ))}
            </div>
            <div className="awards">
              <span className="award-star">✳</span>
              <div>
                <b>Recognized for the work</b>
                <small>
                  Star of the Month · TCS (2×) &nbsp; / &nbsp; Award of
                  Excellence · SBI Global IT Center
                </small>
              </div>
            </div>
          </div>
        </section>
        <section className="experience-section" id="experience">
          <div className="wrap experience-inner">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-line" /> EXPERIENCE
              </div>
              <h2>
                Shipping software
                <br />
                with <em>teams.</em>
              </h2>
            </div>
            <article className="role-card">
              <div className="role-date">
                FEB 2022 — PRESENT <span>·</span> HYDERABAD
              </div>
              <h3>Tata Consultancy Services</h3>
              <p className="role-title">
                Full Stack Developer &amp; Scrum Lead
              </p>
              <p>
                Building and supporting State Bank of India trade finance and
                e-Trade applications, from requirements and implementation
                through production support.
              </p>
              <div className="role-tags">
                <span>Banking</span>
                <span>Full stack</span>
                <span>Scrum</span>
              </div>
            </article>
          </div>
        </section>
        <section className="contact-section" id="contact">
          <div className="wrap contact-inner">
            <div className="eyebrow">
              <span className="eyebrow-line" /> HAVE A GOOD ONE IN MIND?
            </div>
            <h2>
              Let’s make
              <br />
              it <em>happen</em>
              <b>.</b>
            </h2>
            <div className="contact-actions">
              <a
                className="contact-link"
                href="mailto:ganganaboinasairam@gmail.com"
              >
                ganganaboinasairam@gmail.com <Arrow diagonal />
              </a>
              <a className="contact-phone" href="tel:+919542290214">
                +91 95422 90214
              </a>
            </div>
            <div className="contact-orbit">✳</div>
          </div>
        </section>
        <section className="art-section" id="art">
  <div className="color-splash"></div>

  <div className="wrap art-inner">
    <div className="eyebrow">
      <span className="eyebrow-line" /> ART & CREATIVITY
    </div>

    <h2>
      Beyond code,
      <br />
      I create <em>art.</em>
    </h2>

    <p className="art-description">
      A space where passion, ideas, and creativity come together.
      Outside software engineering, I enjoy exploring art,
      abstract visuals, and experimental design.
    </p>

    <div className="instagram-card">
      <div className="instagram-placeholder">
        <span>📸</span>
        <h3>Instagram Gallery</h3>
        <p>Your art previews will appear here.</p>
      </div>

      <a
        className="instagram-button"
        href="https://instagram.com/__mr.pencil__"
        target="_blank"
        rel="noopener noreferrer"
      >
        View on Instagram ↗
      </a>
    </div>
  </div>
</section>
      </main>
      <footer className="footer wrap">
        <a className="wordmark" href="#top">
          SG<span>.</span>
        </a>
        <span>JAVA · REACT · BANKING TECHNOLOGY</span>
        <span>© {year} SAIRAM GANGANABOINA</span>
      </footer>
    </>
  );
}
const isGiftRoute = window.location.pathname.replace(/\/+$/, "") === "/gift";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>{isGiftRoute ? <GiftPage /> : <App />}</React.StrictMode>
);
