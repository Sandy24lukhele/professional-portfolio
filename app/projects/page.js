
const projects = [
  {
    number: "01",
    name: "Hlola",
    category: "BUSINESS MANAGEMENT PLATFORM",
    description:
      "A multi-tenant business management platform designed to help businesses manage inventory, purchasing, sales, suppliers, customers and reporting.",
    technologies: ["Node.js", "JavaScript", "Supabase", "Express"],
    github:
      "https://github.com/Sandy24lukhele/hlola-inventory-intelligence",
    demo: "https://hlola-inventory-intelligence.onrender.com",
    status: "Under Development",
  },
  {
    number: "02",
    name: "LearnBridge-AI",
    category: "EDUCATIONAL MANAGEMENT SYSTEM",
    description:
      "An intelligent school management platform designed to support school administration, teachers, parents and learners through digital educational tools and workflows.",
    technologies: ["Next.js", "React", "TypeScript", "Supabase"],
    github: "https://github.com/Sandy24lukhele/LearnBridge-AI",
    demo: "https://learn-bridge-ai-sepia.vercel.app/",
    status: "Under Development",
  },
  {
    number: "03",
    name: "Facata – Fraud Detection & Scam Intelligence",
    category: "FINANCIAL TECHNOLOGY & FRAUD DETECTION",
    description:
      "An Eswatini-focused fraud detection prototype designed to assess mobile-money transaction risk using behavioural scoring and analyse suspicious SMS messages using rule-based scam detection. Evaluated using synthetic and public synthetic data. Not yet connected to live financial institutions.",
    technologies: [
      "Python",
      "FastAPI",
      "Next.js",
      "JavaScript",
      "Fraud Detection",
      "Rule-Based Analysis",
    ],
    github:
      "https://github.com/Sandy24lukhele/facata-fraud-intelligence",
    demo: "https://facata-fraud-intelligence.vercel.app/",
    status: "Under Development",
  },
  {
    number: "04",
    name: "Mobile Money Transaction Failure Prediction",
    category: "MACHINE LEARNING RESEARCH",
    description:
      "A final-year research project exploring machine-learning techniques for predicting mobile money transaction failures using historical and survey data.",
    technologies: ["Python", "Flask", "MySQL", "Machine Learning"],
    github:
      "https://github.com/Sandy24lukhele/mobile-money-transaction-failure-prediction-app",
    status: "Academic Project",
  },
  {
    number: "05",
    name: "AI-Powered Educational Assessment Platform",
    category: "EDUCATIONAL TECHNOLOGY",
    description:
      "A web-based educational assessment platform designed to support assessment workflows and learner feedback.",
    technologies: ["Python", "Flask", "HTML", "CSS", "Database"],
    github:
      "https://github.com/Sandy24lukhele/edusphere-assessment-Mxolisi-lukhele",
    status: "Academic Project",
  },
  {
    number: "06",
    name: "University Room Ordering System",
    category: "DATABASE & WEB APPLICATION",
    description:
      "A university room booking application designed to manage room availability, reservations and booking conflicts.",
    technologies: ["Python", "MongoDB", "HTML", "CSS", "JavaScript"],
    status: "Academic Group Project",
  },
];

export default function Projects() {
  return (
    <section className="section container">
      <div className="section-heading">
        <p className="eyebrow">SELECTED WORK</p>
        <h1 className="section-title">
          Projects & <span className="accent">Innovation</span>
        </h1>
        <p className="section-description">
          Software and technology projects focused on practical
          challenges in business, education and digital systems.
        </p>
      </div>

      <div className="experience-grid">
        {projects.map((project) => (
          <article className="experience-card glass" key={project.number}>
            <div className="project-card-top">
              <span className="skill-number">{project.number}</span>
              <span className="project-status">{project.status}</span>
            </div>

            <div className="experience-body">
              <span className="eyebrow">{project.category}</span>
              <h2>{project.name}</h2>
              <p>{project.description}</p>

              <div className="project-technologies">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <div className="contact-actions">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="secondary-button"
                  >
                    GitHub →
                  </a>
                )}

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="primary-button"
                  >
                    Live Demo →
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
