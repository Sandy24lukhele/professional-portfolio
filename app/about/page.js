
import Image from "next/image";

export default function About() {
  return (
    <section className="section container">
      <div className="section-heading">
        <p className="eyebrow">GET TO KNOW ME</p>
        <h1 className="section-title">
          About <span className="accent">Me</span>
        </h1>
        <p className="section-description">
          A multidisciplinary ICT professional with a passion for
          technology, practical problem-solving and knowledge sharing.
        </p>
      </div>

      <div className="about-grid">
        <div className="about-image glass">
          <Image
            src="/images/profile-professional.jpeg"
            alt="Mxolisi Sandile Lukhele professional photograph"
            fill
            sizes="(max-width: 768px) 90vw, 380px"
            className="about-photo"
          />
        </div>

        <div className="about-content glass">
          <h3>Technology, innovation and education.</h3>

          <p>
            I hold a Bachelor of Science in Computer Science Education
            from the University of Eswatini. My background brings
            together computer science, ICT education and hands-on
            technical support.
          </p>

          <p>
            My practical experience includes supporting school computer
            laboratories, maintaining networks, troubleshooting hardware
            and software, assisting users and teaching ICT.
          </p>

          <p>
            Beyond technical support, I develop software solutions that
            address practical business and educational challenges. I
            also provide private tutoring in ICT, Mathematics and
            Computer Science.
          </p>

          <div className="about-highlight">
            <span className="accent">My approach</span>
            <p>
              Understand the problem, build a practical solution and
              make technology useful to the people who depend on it.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
