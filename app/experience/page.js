
import Image from "next/image";

const tutoringPhotos = [
  {
    src: "/images/private-tutoring-classroom.jpg",
    alt: "Private tutoring and classroom teaching",
  },
  {
    src: "/images/teaching-lab.jpeg",
    alt: "ICT teaching and computer laboratory instruction",
  },
];

export default function Experience() {
  return (
    <section className="section container">
      <div className="section-heading">
        <p className="eyebrow">PRACTICAL EXPERIENCE</p>
        <h1 className="section-title">
          Beyond the <span className="accent">Screen</span>
        </h1>
        <p className="section-description">
          Applying ICT knowledge in real working, educational and
          technical environments.
        </p>
      </div>

      <div className="experience-grid">
        <article className="experience-card glass">
          <div className="experience-image">
            <Image
              src="/images/computer-lab-setup (1).jpg"
              alt="Computer laboratory setup and printer connectivity"
              fill
              sizes="(max-width: 768px) 90vw, 500px"
            />
          </div>

          <div className="experience-body">
            <span className="eyebrow">EDUCATION & ICT SUPPORT</span>
            <h2>Computer Laboratory Support</h2>
            <p>
              Supporting school ICT operations and helping establish
              reliable computer laboratory environments.
            </p>
            <ul>
              <li>Computer laboratory setup and organisation.</li>
              <li>Connecting and configuring network printers.</li>
              <li>Maintaining computers and supporting users.</li>
              <li>Assisting staff and learners with technical issues.</li>
            </ul>
          </div>
        </article>

        <article className="experience-card glass">
          <div className="experience-image">
            <Image
              src="/images/system-maintenance.jpg"
              alt="Laptops during system maintenance and updates"
              fill
              sizes="(max-width: 768px) 90vw, 500px"
            />
          </div>

          <div className="experience-body">
            <span className="eyebrow">HARDWARE & SYSTEMS</span>
            <h2>Computer Maintenance</h2>
            <p>
              Hands-on experience maintaining computers and
              troubleshooting common hardware and software problems.
            </p>
            <ul>
              <li>Operating system installation and updates.</li>
              <li>Memory upgrades and disk partitioning.</li>
              <li>Hardware and software troubleshooting.</li>
              <li>Data recovery attempts involving damaged storage devices.</li>
            </ul>
          </div>
        </article>

        <article className="experience-card glass">
          <div className="experience-image">
            <Image
              src="/images/cctv-installation.jpg"
              alt="CCTV equipment and security system hardware"
              fill
              sizes="(max-width: 768px) 90vw, 500px"
            />
          </div>

          <div className="experience-body">
            <span className="eyebrow">SECURITY & CONNECTIVITY</span>
            <h2>CCTV & Technical Systems</h2>
            <p>
              Practical exposure to CCTV equipment and technology
              infrastructure.
            </p>
            <ul>
              <li>CCTV equipment and system components.</li>
              <li>Technical equipment and connectivity.</li>
              <li>Exposure to security system infrastructure.</li>
            </ul>
          </div>
        </article>

        <article className="experience-card glass">
          <div className="experience-image">
            <Image
              src="/images/profile-professional.jpeg"
              alt="Professional portrait"
              fill
              sizes="(max-width: 768px) 90vw, 500px"
            />
          </div>

          <div className="experience-body">
            <span className="eyebrow">TEACHING & MENTORING</span>
            <h2>Private Tutoring</h2>
            <p>
              Providing individual academic support to high school
              and university students.
            </p>
            <ul>
              <li>High school ICT practicals and Mathematics.</li>
              <li>University Computer Science tutoring.</li>
              <li>University Mathematics support.</li>
              <li>Explaining technical concepts through practical examples.</li>
            </ul>

            <div className="tutoring-gallery">
              <p className="eyebrow">TEACHING & TUTORING PHOTOGRAPHS</p>

              <div className="tutoring-gallery-track">
                {tutoringPhotos.map((photo) => (
                  <div className="tutoring-gallery-slide" key={photo.src}>
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 768px) 85vw, 400px"
                    />
                  </div>
                ))}
              </div>

              <p className="gallery-hint">
                Swipe or scroll horizontally to view photographs.
              </p>
            </div>
          </div>
        </article>

        <article className="experience-card glass">
          <div className="technical-placeholder">
            <span>05</span>
            <div className="technical-symbol">Wi-Fi</div>
            <p>Home Network Installation</p>
          </div>

          <div className="experience-body">
            <span className="eyebrow">NETWORKING</span>
            <h2>Home Network Installation</h2>
            <p>
              Practical experience installing home Wi-Fi connectivity
              and helping users establish reliable internet access.
            </p>
            <ul>
              <li>Home router installation and configuration.</li>
              <li>Wireless connectivity setup.</li>
              <li>Basic network troubleshooting.</li>
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}
