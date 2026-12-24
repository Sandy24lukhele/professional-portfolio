
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <section className="hero container" id="home">
        <div className="hero-content">
          <div className="availability">
            <span className="status-dot"></span>
            ICT Professional based in Eswatini
          </div>

          <p className="eyebrow">HELLO, I'M</p>

          <h1>
            Mxolisi Sandile
            <span className="accent"> Lukhele.</span>
          </h1>

          <h2>
            ICT Professional <span>•</span> Software Developer
            <span> • </span>Educator
          </h2>

          <p className="hero-description">
            I combine technology, problem-solving and education to build
            practical digital solutions, support reliable ICT systems and
            empower people through technology.
          </p>

          <div className="hero-actions">
            <Link href="/projects" className="primary-button">
              Explore My Work <span>↗</span>
            </Link>

            <Link href="/contact" className="secondary-button">
              Contact Me
            </Link>
          </div>

          <div className="hero-details">
            <div>
              <strong>ICT Support</strong>
              <span>Systems & Networks</span>
            </div>

            <div>
              <strong>Development</strong>
              <span>Web & Business Systems</span>
            </div>

            <div>
              <strong>Education</strong>
              <span>Teaching & Tutoring</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="portrait-glow"></div>

          <div className="portrait-frame glass glow">
            <Image
              src="/images/profile-graduation.jpeg"
              alt="Mxolisi Sandile Lukhele graduation portrait"
              fill
              priority
              sizes="(max-width: 768px) 80vw, 420px"
              className="hero-image"
            />
          </div>

          <div className="floating-card glass">
            <div>
              <strong>Technology with Purpose</strong>
              <p>Learning. Building. Supporting.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-heading">
          <p className="eyebrow">EXPLORE MY PORTFOLIO</p>
          <h2 className="section-title">
            More Than <span className="accent">Technology</span>
          </h2>
          <p className="section-description">
            Explore my professional background, technical capabilities,
            practical experience and software projects.
          </p>
        </div>

        <div className="skills-grid">
          <Link href="/about" className="skill-card glass">
            <span className="skill-number">01</span>
            <h3>About Me</h3>
            <span className="skill-arrow">↗</span>
          </Link>

          <Link href="/skills" className="skill-card glass">
            <span className="skill-number">02</span>
            <h3>Technical Skills</h3>
            <span className="skill-arrow">↗</span>
          </Link>

          <Link href="/experience" className="skill-card glass">
            <span className="skill-number">03</span>
            <h3>Experience</h3>
            <span className="skill-arrow">↗</span>
          </Link>

          <Link href="/projects" className="skill-card glass">
            <span className="skill-number">04</span>
            <h3>Projects</h3>
            <span className="skill-arrow">↗</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
