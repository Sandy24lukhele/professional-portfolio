
export default function Contact() {
  return (
    <section className="section container">
      <div className="contact-panel glass glow">
        <p className="eyebrow">LET'S WORK TOGETHER</p>

        <h1>
          Have a project or opportunity
          <span className="accent"> in mind?</span>
        </h1>

        <p>
          I'm open to opportunities in ICT support, software
          development, networking, education and technology-driven
          innovation.
        </p>

        <div className="contact-actions">
          <a
            href="mailto:mxolisilukhele70@gmail.com"
            className="primary-button"
          >
            Email Me ↗
          </a>

          <a
            href="https://github.com/Sandy24lukhele"
            target="_blank"
            rel="noopener noreferrer"
            className="secondary-button"
          >
            GitHub Profile ↗
          </a>
        </div>

        <div className="contact-details">
          <div>
            <span className="eyebrow">EMAIL</span>
            <p>mxolisilukhele70@gmail.com</p>
          </div>

          <div>
            <span className="eyebrow">LOCATION</span>
            <p>Eswatini</p>
          </div>

          <div>
            <span className="eyebrow">PROFESSIONAL PROFILE</span>
            <p>ICT Professional | Software Developer | Educator</p>
          </div>
        </div>
      </div>
    </section>
  );
}
