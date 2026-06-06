import Avatar from "../components/Avatar";
import { PERSONAL_INFO, EDUCATION_TIMELINE, SKILLS } from "../data";

function About() {
  return (
    <div className="page-container">
      {/* Header Section */}
      <div className="about-header">
        <Avatar
          avatarUrl={PERSONAL_INFO.avatarUrl}
          name={PERSONAL_INFO.name}
          size="large"
        />
        <h1 className="page-title">Tentang Saya</h1>
        <p className="page-subtitle">
          {PERSONAL_INFO.role} di {PERSONAL_INFO.school}
        </p>
      </div>

      {/* Bio & Vision Section */}
      <section className="bio-section">
        <div className="bio-content">
          <h2 className="section-title">Profil Singkat</h2>
          <p className="about-description">{PERSONAL_INFO.bio}</p>
          {/* <div className="vision-card">
            <h3 className="vision-title">Visi Karir</h3>
            <p className="vision-text">{PERSONAL_INFO.vision}</p>
          </div> */}
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="contact-info-section">
        <h2 className="section-title">Informasi Kontak</h2>
        <div className="contact-info-grid">
          <div className="contact-info-item">
            <img className="logo-contact" src="/public/logo/mail.png" />

            <span>{PERSONAL_INFO.email}</span>
          </div>
          <div className="contact-info-item">
            <img className="logo-contact" src="/public/logo/whatsapp.png" />
            <span>{PERSONAL_INFO.phone}</span>
          </div>
          <div className="contact-info-item">
            <img className="logo-contact" src="/public/logo/map.png" />
            <span>{PERSONAL_INFO.location}</span>
          </div>
          <div className="contact-info-item">
            <img className="logo-contact" src="/public/logo/school.png" />
            <span>{PERSONAL_INFO.school}</span>
          </div>
        </div>
      </section>

      {/* Education Timeline Section */}
      <section className="timeline-section">
        <h2 className="section-title">Riwayat Pendidikan</h2>
        <div className="timeline">
          {EDUCATION_TIMELINE.map((edu) => (
            <div key={edu.id} className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <div className="timeline-year">{edu.year}</div>
                <h3 className="timeline-title">{edu.institution}</h3>
                <div className="timeline-location">{edu.location}</div>
                <p className="timeline-description">{edu.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section className="skills-section">
        <h2 className="section-title">pelajaran yang telah dipelajari</h2>
        <div className="skills-grid">
          {SKILLS.map((skillGroup) => (
            <div key={skillGroup.id} className="skill-category-card">
              <h3 className="skill-category-title">{skillGroup.category}</h3>
              <div className="skill-items">
                {skillGroup.items.map((item, index) => (
                  <span key={index} className="skill-tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default About;
