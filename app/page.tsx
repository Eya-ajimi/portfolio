"use client";

import { motion } from "framer-motion";
import {
  
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Download,
  BrainCircuit,
  Database,
  Workflow,
  Code2,
  Server,
  Smartphone,
  Wrench,
  Sparkles,
  HeartPulse,
  Shirt,
  Activity,
  ScanLine,
  Factory,
  Car,
  SquareKanban,
  Users,
} from "lucide-react";
import { NeuralField, ScrollBar, Spotlight } from "./effects";

const icons = [HeartPulse, Shirt, Activity, ScanLine, Factory, Car, SquareKanban, Users];

const projects = [
  {
    number: "01",
    name: "ALIA",
    type: "Conversational AI · Healthcare training",
    description:
      "An AI-powered conversational avatar and training platform designed for medical-representative simulations, contextual assistance and interaction traceability.",
    contribution:
      "LLM integration, RAG pipeline design, OCR integration, multi-model orchestration and AI application development.",
    stack: ["Python", "LLMs", "RAG", "LangChain", "OCR", "React", "Supabase"],
    accent: "mint",
    status: "Academic project · ESPRIT · 2025–2026",
  },
  {
    number: "02",
    name: "DressMe",
    type: "AI Fashion Assistant · Recommendations",
    description:
      "An AI-powered fashion assistant combining a digital wardrobe, personalized item recommendations, semantic retrieval and virtual try-on.",
    contribution:
      "Developed AI-assisted recommendation workflows, semantic search integration and application features for a digital wardrobe experience.",
    stack: ["Python", "LLM Agent", "pgvector", "Semantic Search", "React", "FastAPI"],
    accent: "violet",
    status: "Academic project · 2026",
  },
  {
    number: "03",
    name: "Clinical Decision Support System for Breast Cancer",
    type: "Healthcare AI · Machine Learning · Explainability",
    description:
      "A collaborative research prototype exploring tumor classification, treatment decision support, therapy intensity, hormone-resistance risk, recurrence risk and pathological complete response (pCR) prediction.",
    contribution:
      "Applied the CRISP-DM methodology to real clinical datasets, with attention to model interpretability and clinical safety. Models explored: tumor classification — MLP, Logistic Regression, KNN, L2-SVM, GRU-SVM and Softmax; treatment decision support — Logistic Regression; therapy intensity — IRT, Ridge Regression and KNN; hormone-resistance risk — XGBoost; recurrence risk — Random Forest, XGBoost and LightGBM; pCR prediction — ANN, XGBoost and LightGBM. Research prototype only; not a substitute for clinical judgment.",
    stack: ["Python", "Machine Learning", "Scikit-learn", "XGBoost", "LightGBM", "Random Forest", "CRISP-DM"],
    accent: "mint",
    status: "Collaborative academic project · Research prototype",
  },
  {
    number: "04",
    name: "RadioAI — Chest X-ray Analysis & Report Generation",
    type: "Medical AI · Deep Learning · Retrieval-Augmented Generation",
    description:
      "An academic deep-learning pipeline that predicts radiographic findings from chest X-rays, retrieves relevant historical reports and generates structured, source-grounded report suggestions.",
    contribution:
      "Combined a DenseNet121-based CNN, MPNet embeddings, MedCPT reranking and a Writer–Verifier LLM workflow. n8n and FastAPI orchestrate the workflow from image upload to structured output. This is a research prototype, not a clinical diagnostic tool.",
    stack: ["DenseNet121", "CNN", "MPNet", "MedCPT", "RAG", "LLM Agents", "n8n", "FastAPI"],
    accent: "violet",
    status: "Advanced Deep Learning project · Academic research prototype",
  },
  {
    number: "05",
    name: "Industrial Traceability & AI Assistant",
    type: "Industry · Full-stack engineering · AI integration",
    description:
      "A platform for tracking industrial production equipment, complemented by an AI assistant to help users access operational information.",
    contribution:
      "Worked on a Spring Boot API, React interface, MySQL integration, authentication and role-based access control, alongside AI-assistant integration.",
    stack: ["Spring Boot", "React", "MySQL", "LLM Integration", "JWT", "RBAC"],
    accent: "orange",
    status: "Internship project · Sagemcom",
  },
  {
    number: "06",
    name: "License Plate Tracking",
    type: "Deep Learning · Computer Vision",
    description:
      "A computer-vision project exploring CNN-based methods for license-plate detection and tracking.",
    contribution: "Implemented and experimented with deep-learning approaches for image-based detection and tracking.",
    stack: ["Python", "CNN", "Deep Learning", "OpenCV", "Image Processing"],
    accent: "blue",
    status: "Academic project",
  },
  {
    number: "07",
    name: "Project Management Web Application",
    type: "Full-stack engineering · Web application",
    description:
      "A web application for managing projects and their workflows, built with a JavaScript-based full-stack architecture.",
    contribution:
      "Developed application features, integrated backend APIs and worked with a containerized deployment setup.",
    stack: ["React", "Node.js", "Express", "MySQL", "Docker", "Docker Compose", "Nginx"],
    accent: "pink",
    status: "Internship project · NEXTSTEP · 2025",
  },
  {
    number: "08",
    name: "Powerback — Employee Review Platform",
    type: "HR Tech · Web & Mobile Application",
    description:
      "An employee review platform developed for companies to support employee evaluation and feedback through web and mobile client applications.",
    contribution:
      "Contributed to the development of Powerback across two client platforms: web and mobile.",
    stack: ["React", "React Native", "Firebase"],
    accent: "yellow",
    status: "End-of-Studies Internship · Tunisia Highscale · Jan–May 2024",
  },
];

const skillGroups = [
  {
    icon: BrainCircuit,
    title: "AI, Generative AI & Agentic Systems",
    items: [
      "LLM Integration",
      "Retrieval-Augmented Generation (RAG)",
      "AI Agents",
      "Multi-model Orchestration",
      "LangChain",
      "Prompt Engineering",
      "OCR",
      "Embeddings",
      "Semantic Search",
    ],
  },
  {
    icon: Database,
    title: "Data Science & Machine Learning",
    items: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Supervised Learning",
      "Model Evaluation",
      "XGBoost",
      "LightGBM",
      "Random Forest",
      "CRISP-DM",
      "SQL",
    ],
  },
  {
    icon: Workflow,
    title: "Deep Learning & Applied AI",
    items: [
      "Neural Networks",
      "CNN",
      "DenseNet121",
      "MLP",
      "OpenCV",
      "Image Processing",
      "Recommendation Workflows",
      "Medical AI Research",
    ],
  },
  {
    icon: Server,
    title: "Backend & Data Systems",
    items: [
      "FastAPI",
      "Node.js",
      "Express.js",
      "Spring Boot",
      "REST APIs",
      "MySQL",
      "PostgreSQL",
      "Firebase",
      "Supabase",
      "pgvector",
    ],
  },
  {
    icon: Smartphone,
    title: "Frontend & Mobile Development",
    items: [
      "React",
      "React Native",
      "Angular",
      "JavaScript",
      "HTML",
      "CSS",
      "Bootstrap",
      "Flutter",
    ],
  },
  {
    icon: Wrench,
    title: "Engineering Tools & Practices",
    items: [
      "Git",
      "GitHub",
      "Docker",
      "Docker Compose",
      "Nginx",
      "Linux",
      "Postman",
      "JWT",
      "Role-Based Access Control",
    ],
  },
];

const experience = [
  {
    role: "Industrial Traceability Platform & AI Assistant",
    company: "Sagemcom",
    period: "Internship",
    detail:
      "Contributed to an industrial traceability platform using Spring Boot, React and MySQL, with an integrated AI assistant and role-based access.",
  },
  {
    role: "Project Management Web Application",
    company: "NEXTSTEP",
    period: "Jul – Aug 2025",
    detail:
      "Developed a project-management web application using React, Node.js, Express and MySQL, with Docker-based deployment.",
  },
  {
    role: "Powerback — Employee Review Platform",
    company: "Tunisia Highscale",
    period: "Jan – May 2024",
    detail:
      "Contributed to an employee review application delivered across web and mobile platforms using React, React Native and Firebase.",
  },
  {
    role: "Cheque Management Dashboard",
    company: "ETAP",
    period: "Jul – Aug 2023",
    detail:
      "Contributed to a cheque-management dashboard for the finance department using Angular, Node.js, Express and SQL.",
  },
];

const reveal = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
};

export default function Home() {
  return (
    <main>
      <ScrollBar />
      <Spotlight />
      <nav className="nav shell">
        <a className="brand" href="#home" aria-label="Eya Lajimi home">
          EL<span>.</span>
        </a>
        <div className="navlinks">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </div>
        <a className="nav-cta" href="mailto:ajimieya1@gmail.com">
          Let&apos;s talk <ArrowUpRight size={15} />
        </a>
      </nav>

      <section id="home" className="hero shell">
        <div className="hero-copy">
          <motion.div initial="hidden" animate="visible" variants={reveal}>
            <div className="eyebrow">
              <span className="pulse" /> AVAILABLE FOR 2027 GRADUATION INTERNSHIP
            </div>
            <h1>
              Building intelligent
              <br />
              <em>systems</em> with AI<span className="dot">.</span>
            </h1>
            <p className="hero-lead">
              I&apos;m Eya Lajimi, a final-year Data Science Engineering student at ESPRIT.
              I build AI-powered applications and data-driven systems, with a focus on
              Generative AI, agentic workflows, machine learning and software engineering.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">
                Explore my work <ArrowUpRight size={17} />
              </a>
              <a
                className="button secondary"
                href="/EyaLajimi_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Download CV <Download size={16} />
              </a>
            </div>
            <div className="socials">
              <a href="https://github.com/Eya-ajimi" target="_blank" rel="noopener noreferrer">
                <Github size={17} /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/eya-lajimi-a74213226/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin size={17} /> LinkedIn
              </a>
              <span className="location">
                Based in Tunisia · Open to remote and on-site opportunities in Europe
              </span>
            </div>
          </motion.div>
        </div>
        <motion.div
          className="hero-art"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <NeuralField />
          <div className="float-tag tag-a">
            <Sparkles size={14} /> LLM + RAG
          </div>
          <div className="float-tag tag-b">
            <Database size={14} /> Data systems
          </div>
          <div className="float-tag tag-c">
            <Workflow size={14} /> AI agents
          </div>
        </motion.div>
        <div className="hero-bottom">
          <span>01 / INTRODUCTION</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div>
          {[0, 1].map((copy) =>
            ["Generative AI", "Agentic workflows", "RAG pipelines", "Machine learning", "Computer vision", "Full-stack engineering"].map((word) => (
              <span key={copy + word}>{word} ✦</span>
            ))
          )}
        </div>
      </div>

      <section id="about" className="section shell">
        <div className="section-kicker">01 — ABOUT</div>
        <div className="about-grid">
          <h2>
            Engineering ideas
            <br />
            into <em>useful AI.</em>
          </h2>
          <div className="about-text">
            <p>
              I am a final-year Data Science Engineering student at <strong>ESPRIT</strong>,
              Tunisia. My work brings together AI application development, machine learning,
              data-driven systems and software engineering.
            </p>
            <p>
              Across academic and professional projects, I have worked on LLM-powered
              applications, RAG pipelines, OCR, recommendation workflows, deep learning,
              healthcare research prototypes and full-stack web and mobile applications.
            </p>
            <p>
              I am seeking a <strong>six-month graduation internship in 2027</strong> where
              I can contribute to a real engineering team and continue developing reliable,
              useful AI systems.
            </p>
            <div className="stat-row">
              <div>
                <b>08</b>
                <span>Selected projects</span>
              </div>
              <div>
                <b>AI + DS</b>
                <span>Technical focus</span>
              </div>
              <div>
                <b>2027</b>
                <span>PFE availability</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="section projects-section">
        <div className="shell">
          <div className="section-head">
            <div>
              <div className="section-kicker">02 — SELECTED WORK</div>
              <h2>
                Projects with
                <br />
                <em>purpose.</em>
              </h2>
            </div>
            <p>
              A selection of academic research prototypes, applied AI systems and
              professional software projects across healthcare, industry, HR technology
              and data-driven applications.
            </p>
          </div>
          <div className="project-list">
            {projects.map((project, i) => {
              const Icon = icons[i];
              return (
              <motion.article
                className={`project-card ${project.accent}`}
                key={project.number}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.18 }}
                variants={reveal}
              >
                <div className="project-number">{project.number}</div>
                <div className="project-main">
                  <div className="project-type">{project.type}</div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="contribution">
                    <b>PROJECT CONTRIBUTION</b>
                    <span>{project.contribution}</span>
                  </div>
                  <div className="tags">
                    {project.stack.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                  <div className="project-foot">
                    <span>{project.status}</span>
                    <span>PROJECT DETAILS AVAILABLE ON REQUEST ↗</span>
                  </div>
                </div>
                <div className="project-visual">
                  <div className="visual-grid" />
                  <div className="visual-orb">
                    <Icon size={36} />
                  </div>
                  <div className="visual-label">{project.number} / 08</div>
                </div>
              </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="skills" className="section shell">
        <div className="section-kicker">03 — TECHNICAL TOOLKIT</div>
        <div className="section-head">
          <h2>
            Technologies behind
            <br />
            <em>the work.</em>
          </h2>
          <p>
            A practical overview of the languages, frameworks, AI methods and engineering
            tools used across my projects.
          </p>
        </div>
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div className="skill-card" key={group.title}>
              <group.icon size={22} />
              <h3>{group.title}</h3>
              <div className="tags">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="experience" className="section experience-section">
        <div className="shell">
          <div className="section-kicker">04 — EXPERIENCE</div>
          <h2>
            Where I&apos;ve
            <br />
            <em>contributed.</em>
          </h2>
          <div className="timeline">
            {experience.map((item, index) => (
              <div className="timeline-item" key={`${item.company}-${item.role}`}>
                <div className="timeline-index">{String(index + 1).padStart(2, "0")}</div>
                <div>
                  <div className="timeline-meta">
                    {item.period} · {item.company}
                  </div>
                  <h3>{item.role}</h3>
                  <p>{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section shell">
        <div className="section-kicker">05 — EDUCATION & INTERESTS</div>
        <div className="edu-grid">
          <div>
            <h2>
              Learning with
              <br />
              <em>intent.</em>
            </h2>
            <h3>Engineering Degree in Data Science</h3>
            <p>ESPRIT — Tunisia · Final-year student</p>
          </div>
          <div className="interest-box">
            <span>AREAS OF INTEREST</span>
            <div className="interest-list">
              <b>Agentic AI</b>
              <b>LLM Evaluation</b>
              <b>Applied NLP</b>
              <b>Machine Learning</b>
              <b>Data Engineering</b>
              <b>Responsible AI</b>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="shell contact-inner">
          <div className="section-kicker">06 — CONTACT</div>
          <h2>
            Have an AI challenge
            <br />
            worth <em>building?</em>
          </h2>
          <p>
            I am open to six-month graduation internship opportunities in AI, Data Science
            and intelligent software engineering for 2027.
          </p>
          <a className="button primary" href="mailto:ajimieya1@gmail.com">
            Get in touch <ArrowUpRight size={17} />
          </a>
          <div className="contact-links">
            <a href="mailto:ajimieya1@gmail.com">
              <Mail size={17} /> ajimieya1@gmail.com
            </a>
            <a href="https://github.com/Eya-ajimi" target="_blank" rel="noopener noreferrer">
              <Github size={17} /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/eya-lajimi-a74213226/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin size={17} /> LinkedIn
            </a>
          </div>
        </div>
      </section>

      <footer className="shell footer">
        <span>© 2026 Eya Lajimi</span>
        <span>Designed to make the work speak.</span>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}
