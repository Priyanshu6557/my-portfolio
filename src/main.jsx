import React from "react";
import { createRoot } from "react-dom/client";
import {
  Github,
  Linkedin,
  Mail,
  ArrowUpRight,
  Code2,
  BrainCircuit,
  Laptop,
  Sparkles,
  GraduationCap,
  BriefcaseBusiness,
  FolderGit2,
  Award,
  MapPin
} from "lucide-react";

import "./style.css";

const skills = {
  Languages: ["Java", "JavaScript", "Python", "C", "HTML", "CSS"],
  Frontend: ["React.js", "Responsive UI", "Chart.js"],
  Backend: ["Node.js", "Express.js", "Django", "REST APIs", "Socket.io"],
  "Database & Tools": [
    "MongoDB",
    "MySQL",
    "Firebase",
    "Git",
    "GitHub"
  ]
};

const projects = [
  {
    name: "Hospital Connect",
    tag: "Healthcare Platform",
    desc: "A healthcare platform concept focused on making essential patient and hospital information easier to access.",
    stack: ["Web Development"],
    icon: "✚",
    live: "https://hospital-connect-frontend.onrender.com/",
    github: null
  },
  {
    name: "Language Translator",
    tag: "Web Utility",
    desc: "A browser-based translation interface built with core web technologies and a clean, simple user experience.",
    stack: ["HTML", "CSS", "JavaScript"],
    icon: "文",
    live: "https://language-translator-neon.vercel.app/",
    github: null
  },
  {
    name: "Personal Portfolio",
    tag: "Portfolio Website",
    desc: "A responsive and animated portfolio website showcasing development skills, projects, internship experience and learning journey.",
    stack: ["React", "Vite", "JavaScript", "CSS3"],
    icon: "⌘",
    live: "https://my-portfolio-tau-ten-21.vercel.app/",
    github: "https://github.com/Priyanshu6557/my-portfolio"
  }
];

const internshipProjects = [
  {
    name: "TaskFlow",
    desc: "Full-stack task manager developed during internship, with a React interface, Express backend and MongoDB storage.",
    stack: "React · Express · MongoDB"
  },
  {
    name: "ConnectX",
    desc: "Real-time chat application work involving live messaging features and Firebase integration.",
    stack: "React · Socket.io · Firebase"
  },
  {
    name: "EduTrack",
    desc: "Student results management system with database-backed records and chart-based result insights.",
    stack: "Django · MySQL · Chart.js"
  }
];

const experience = [
  {
    company: "Armbh Technologies Edutech Pvt. Ltd. (ArmbhTech)",
    role: "Web Development Intern · Remote",
    date: "May 2026 – Aug 2026",
    points: [
      "Worked on TaskFlow, a task manager using React, Express and MongoDB.",
      "Contributed to ConnectX real-time chat features using React, Socket.io and Firebase.",
      "Worked on EduTrack, a student result system using Django, MySQL and Chart.js."
    ]
  },
  {
    company: "Netcamp Solutions Pvt. Ltd.",
    role: "Summer Intern · Ghaziabad (On-site)",
    date: "Jun 2026 – Jul 2026",
    points: [
      "Completed practical training in web development, Android development and networking.",
      "Covered Core Java concepts and hands-on technical learning."
    ]
  }
];

const certificates = [
  "Microsoft Azure Cognitive Services — Computer Vision App",
  "Simplilearn — Machine Learning Using Python",
  "Simplilearn — AI Beginner’s Guide",
  "Infosys Springboard — Introduction to Hardware & Software",
  "Coursera — WordPress",
  "Netcamp — Network Management, Web Development & Ethical Hacking",
  "Netcamp — Android with Core Java / Industrial Training"
];

function AnimatedDeveloper() {
  return (
    <div
      className="scene"
      aria-label="Animated cartoon developer working at a laptop"
    >
      <div className="scene-halo"></div>
      <div className="orbit orbit1"></div>
      <div className="orbit orbit2"></div>

      <div className="floating code-float">{`{ }`}</div>

      <div className="floating ai-float">
        AI <Sparkles size={15} />
      </div>

      <div className="floating js-float">JS</div>

      <div className="character">
        <div className="hair"></div>

        <div className="head">
          <i className="ear left"></i>
          <i className="ear right"></i>
          <i className="eye left"></i>
          <i className="eye right"></i>
          <i className="brow left"></i>
          <i className="brow right"></i>
          <i className="nose"></i>
          <i className="smile"></i>
        </div>

        <div className="neck"></div>

        <div className="body">
          <i className="drawstring one"></i>
          <i className="drawstring two"></i>
          <i className="pocket"></i>
        </div>

        <div className="arm left"></div>
        <div className="arm right"></div>

        <div className="laptop">
          <div className="screen">
            <span>const</span> <b>future</b> = <em>"code"</em>;
            <br />
            <small>buildSomething();</small>
            <div className="typing-cursor"></div>
          </div>

          <div className="laptop-base"></div>
        </div>
      </div>

      <div className="scene-caption">
        <span className="live-dot"></span>
        Currently building & learning
      </div>
    </div>
  );
}

function Header() {
  return (
    <header className="header">
      <a href="#home" className="logo">
        <span>PS</span> Priyanshu<span className="blue">.dev</span>
      </a>

      <nav>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a className="nav-contact" href="#contact">
          Contact ↗
        </a>
      </nav>
    </header>
  );
}

function App() {
  return (
    <>
      <Header />

      <main>
        {/* HERO SECTION */}

        <section className="hero section" id="home">
          <div className="hero-text">
            <div className="eyebrow">
              <span className="live-dot"></span>
              CSE (AI & ML) STUDENT
            </div>

            <h1>
              Hey, I'm <span className="gradient">Priyanshu</span>
              <br />
              I make ideas
              <br />
              work on the web<span className="blue">.</span>
            </h1>

            <p className="intro">
              Aspiring Software Developer interested in web technologies,
              problem-solving and exploring the possibilities of AI.
            </p>

            <div className="hero-actions">
              <a className="button primary" href="#projects">
                Explore my work <ArrowUpRight size={17} />
              </a>

              <a className="button outline" href="#contact">
                Let's connect
              </a>
            </div>

            <div className="social-row">
              <a
                href="https://github.com/Priyanshu6557"
                target="_blank"
                rel="noreferrer"
              >
                <Github size={17} /> GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/in/priyanshu-sonker-b1374a332/"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={17} /> LinkedIn ↗
              </a>

              <span>
                <MapPin size={15} /> Lucknow, India
              </span>
            </div>
          </div>

          <AnimatedDeveloper />
        </section>

        {/* ABOUT SECTION */}

        <section className="section" id="about">
          <div className="section-title">
            <span className="kicker">A LITTLE ABOUT ME</span>
            <h2>
              Curious mind. <span className="gradient">Builder's heart.</span>
            </h2>
          </div>

          <div className="info-grid">
            <article className="info-card">
              <div className="iconbox">
                <GraduationCap />
              </div>

              <h3>My journey</h3>

              <p>
                I'm pursuing B.Tech in Computer Science & Engineering
                (AI & ML). I enjoy turning ideas into practical web
                experiences and continuously improving my development skills.
              </p>
            </article>

            <article className="info-card">
              <div className="iconbox">
                <BrainCircuit />
              </div>

              <h3>What I'm exploring</h3>

              <p>
                Modern frontend development, backend fundamentals,
                databases, real-time applications and the intersection
                of software development with AI.
              </p>
            </article>

            <article className="info-card">
              <div className="iconbox">
                <Code2 />
              </div>

              <h3>My approach</h3>

              <p>
                Learn by building, stay curious, collaborate with
                others and keep improving one project at a time.
              </p>
            </article>
          </div>
        </section>

        {/* SKILLS SECTION */}

        <section className="section" id="skills">
          <div className="section-title">
            <span className="kicker">MY TECH TOOLKIT</span>

            <h2>
              Skills I'm <span className="gradient">working with</span>
            </h2>
          </div>

          <div className="skills-grid">
            {Object.entries(skills).map(([group, items]) => (
              <article className="skill-card" key={group}>
                <h3>{group}</h3>

                <div className="pills">
                  {items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* EXPERIENCE SECTION */}

        <section className="section" id="experience">
          <div className="section-title">
            <span className="kicker">LEARNING IN THE REAL WORLD</span>

            <h2>
              Experience & <span className="gradient">internships</span>
            </h2>
          </div>

          <div className="timeline">
            {experience.map((item, i) => (
              <article className="exp-card" key={item.company}>
                <div className="timeline-mark">{i + 1}</div>

                <div className="exp-heading">
                  <div>
                    <h3>{item.company}</h3>
                    <p>{item.role}</p>
                  </div>

                  <span className="date">{item.date}</span>
                </div>

                <ul>
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                {i === 0 && (
                  <div className="internship-projects">
                    <span className="small-label">
                      INTERNSHIP PROJECTS · NOT PUBLIC ON GITHUB
                    </span>

                    <div className="internship-project-grid">
                      {internshipProjects.map((p) => (
                        <div className="mini-project" key={p.name}>
                          <h4>{p.name}</h4>
                          <p>{p.desc}</p>
                          <span>{p.stack}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* PROJECTS SECTION */}

        <section className="section" id="projects">
          <div className="section-title">
            <span className="kicker">SELECTED WORK</span>

            <h2>
              Projects that <span className="gradient">make ideas real</span>
            </h2>

            <p className="section-sub">
              Personal and practice projects. Internship work is listed
              separately above.
            </p>
          </div>

          <div className="project-grid">
            {projects.map((p, i) => (
              <article className="project-card" key={p.name}>
                <div className={`project-visual visual-${i + 1}`}>
                  <div className="visual-grid"></div>

                  <span className="visual-symbol">{p.icon}</span>

                  <span className="visual-tag">{p.tag}</span>
                </div>

                <div className="project-content">
                  <span className="project-tag">{p.tag}</span>

                  <h3>{p.name}</h3>

                  <p>{p.desc}</p>

                  <div className="stack">
                    {p.stack.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>

                  {/* PROJECT LINKS */}

                  <div className="project-links">
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-btn"
                    >
                      Live Demo <ArrowUpRight size={16} />
                    </a>

                    {p.github && (
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-btn github-btn"
                      >
                        <Github size={16} />
                        GitHub <ArrowUpRight size={16} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* EDUCATION SECTION */}

        <section className="section" id="education">
          <div className="section-title">
            <span className="kicker">EDUCATION</span>

            <h2>
              Building my <span className="gradient">foundation</span>
            </h2>
          </div>

          <div className="education-list">
            <article className="education-card">
              <div className="iconbox">
                <GraduationCap />
              </div>

              <div>
                <h3>
                  B.Tech — Computer Science & Engineering (AI & ML)
                </h3>

                <p>
                  Ambalika Institute of Management and Technology, Lucknow
                </p>

                <span>2024 – 2028</span>
              </div>
            </article>

            <article className="education-card">
              <div className="iconbox">
                <Laptop />
              </div>

              <div>
                <h3>Intermediate & High School</h3>

                <p>New Standard Public School, Raebareli</p>

                <span>2021 – 2024</span>
              </div>
            </article>
          </div>
        </section>

        {/* CERTIFICATES SECTION */}

        <section className="section" id="certificates">
          <div className="section-title">
            <span className="kicker">ALWAYS LEARNING</span>

            <h2>
              Certifications & <span className="gradient">training</span>
            </h2>
          </div>

          <div className="cert-grid">
            {certificates.map((c) => (
              <div className="cert-card" key={c}>
                <Award size={19} />
                <span>{c}</span>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}

        <section className="section contact-section" id="contact">
          <div className="contact-panel">
            <div>
              <span className="kicker">HAVE AN IDEA OR OPPORTUNITY?</span>

              <h2>
                Let's create something <span className="gradient">great.</span>
              </h2>

              <p>
                Always open to connecting, learning and collaborating.
              </p>
            </div>

            <a className="button primary" href="mailto:psonker050@gmail.com">
              <Mail size={17} /> Email me ↗
            </a>
          </div>

          <div className="contact-links">
            <a href="mailto:psonker050@gmail.com">
              psonker050@gmail.com
            </a>

            <a
              href="https://github.com/Priyanshu6557"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/priyanshu-sonker-b1374a332/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>

            <span>+91 91516 36151</span>
          </div>
        </section>
      </main>

      {/* FOOTER */}

      <footer>
        <span>© 2026 Priyanshu Sonker</span>

        <span>
          Designed with curiosity <b>✦</b> and code.
        </span>

        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
