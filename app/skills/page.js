
const skillCategories = [
  {
    number: "01",
    title: "ICT Support & Systems",
    skills: [
      "Windows installation and configuration",
      "Hardware and software troubleshooting",
      "System maintenance and upgrades",
      "Data backup and recovery",
      "Microsoft 365 support",
      "User accounts and access management",
    ],
  },
  {
    number: "02",
    title: "Networking & Infrastructure",
    skills: [
      "LAN and WAN configuration",
      "Wi-Fi and network troubleshooting",
      "VLANs and routing fundamentals",
      "Network security and ACLs",
      "Cisco Packet Tracer",
      "Network printer configuration",
    ],
  },
  {
    number: "03",
    title: "Software Development",
    skills: [
      "Python and JavaScript",
      "Node.js and Flask",
      "HTML and CSS",
      "Next.js and React",
      "Git and GitHub",
      "REST API integration",
    ],
  },
  {
    number: "04",
    title: "Databases & Data",
    skills: [
      "MySQL and PostgreSQL",
      "MongoDB",
      "Supabase",
      "SQL queries and database design",
      "Data preprocessing and analysis",
      "Database integration in business applications",
    ],
  },
  {
    number: "05",
    title: "AI Integration & Machine Learning",
    skills: [
      "Integrating AI capabilities into software systems",
      "Generative AI API integration",
      "AI-powered business and educational applications",
      "Machine learning fundamentals",
      "Predictive modelling and classification",
      "Model training, evaluation and performance analysis",
      "Python-based machine learning workflows",
    ],
  },
  {
    number: "06",
    title: "Cybersecurity & Access",
    skills: [
      "Cybersecurity fundamentals",
      "User permissions and access control",
      "Antivirus and endpoint protection",
      "Data confidentiality",
      "Security awareness",
      "Secure system configuration",
    ],
  },
  {
    number: "07",
    title: "Education & Communication",
    skills: [
      "ICT teaching and tutoring",
      "Computer Science tutoring",
      "Mathematics tutoring",
      "Technical documentation",
      "User training and support",
      "Problem-solving and communication",
    ],
  },
];

const certifications = [
  "Cisco — Introduction to Networks (CCNA 1)",
  "Cisco — Switching, Routing and Wireless Essentials (CCNA 2)",
  "Cisco — Introduction to Cybersecurity",
  "Cisco — Cybersecurity Essentials",
  "Junior Cybersecurity Analyst Career Path",
  "UniAthena — Essentials of MS Excel: Formulas and Functions",
  "UniAthena — Basics in Machine Learning",
];

export default function Skills() {
  return (
    <section className="section container">
      <div className="section-heading">
        <p className="eyebrow">WHAT I BRING</p>
        <h1 className="section-title">
          Technical <span className="accent">Capabilities</span>
        </h1>
        <p className="section-description">
          A combination of technical, analytical, development and
          communication skills built through education, practical work
          and software development projects.
        </p>
      </div>

      <div className="skills-grid">
        {skillCategories.map((category) => (
          <article className="skill-card glass" key={category.number}>
            <span className="skill-number">{category.number}</span>
            <h3>{category.title}</h3>

            <ul className="skill-list">
              {category.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="section-heading" style={{ marginTop: "90px" }}>
        <p className="eyebrow">PROFESSIONAL DEVELOPMENT</p>
        <h2 className="section-title">
          Certifications & <span className="accent">Training</span>
        </h2>
      </div>

      <div className="about-content glass">
        <ul className="certification-list">
          {certifications.map((certification) => (
            <li key={certification}>{certification}</li>
          ))}
        </ul>

        <div className="about-highlight">
          <span className="accent">Currently learning</span>
          <p>
            Cisco CCNA 3 — Enterprise Networking, Security and Automation.
            Expected completion: February 2027.
          </p>
        </div>
      </div>
    </section>
  );
}
