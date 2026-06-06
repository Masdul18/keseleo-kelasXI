import { Link } from 'react-router-dom';
import Avatar from '../components/Avatar';
import { PERSONAL_INFO, QUICK_INFO, PROJECTS } from '../data';

function HomePage() {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div className="page-container">
          <div className="hero-content">
            <Avatar 
              avatarUrl={PERSONAL_INFO.avatarUrl} 
              name={PERSONAL_INFO.name}
              size="large"
            />
            
            <h1 className="hero-title">
              {PERSONAL_INFO.name}
            </h1>
            
            <p className="hero-subtitle">
              {PERSONAL_INFO.role}
            </p>
            
            <p className="hero-description">
              {PERSONAL_INFO.bio}
            </p>
            
            <div className="hero-cta">
              <a href="#projects" className="btn-primary">
                Lihat Proyek Saya
              </a>
              <a href="#contact" className="btn-secondary">
                Hubungi Saya
              </a>
            </div>
          </div>
        </div>

      </section>

      {/* Quick Info Section */}
      <section id="info" className="quick-info-section">
        <div className="page-container">
          <div className="info-grid">
            {QUICK_INFO.map((info) => (
              <div key={info.id} className="info-card">
                <div className="info-icon">{info.icon}</div>
                <h3>{info.title}</h3>
                <p>{info.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="home-about-section">
        <div className="page-container">
          <h2 className="section-title">Tentang Saya</h2>
          <div className="about-content-home">
            <div className="about-text">
              <p className="about-description">{PERSONAL_INFO.bio}</p>
              {/* <div className="vision-card">
                <h3 className="vision-title">Visi Karir</h3>
                <p className="vision-text">{PERSONAL_INFO.vision}</p>
              </div> */}
            </div>
            
            <div className="contact-info-grid">
              <div className="contact-info-item">
            <img className="logo-contact" src="/assets/logo/mail.png" />
                <span>{PERSONAL_INFO.email}</span>
              </div>
              <div className="contact-info-item">
             <img className="logo-contact" src="/assets/logo/whatsapp.png" />
                <span>{PERSONAL_INFO.phone}</span>
              </div>
              <div className="contact-info-item">
            <img className="logo-contact" src="/assets/logo/map.png" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
              <div className="contact-info-item">
            <img className="logo-contact" src="/assets/logo/school.png" />
                <span>{PERSONAL_INFO.school}</span>
              </div>
            </div>

            <div className="cta-center">
              <Link to="/about" className="btn-secondary">
                Lihat Detail Lengkap →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="home-projects-section">
        <div className="page-container">
          <h2 className="section-title">Proyek Saya</h2>
          <p className="section-subtitle">
            Kumpulan proyek yang telah saya kerjakan selama Kelas XI
          </p>

          <div className="project-grid">
            {PROJECTS.slice(0, 6).map((project) => (
              <div key={project.id} className="project-card">
                {project.projectImage && (
                  <div className="project-image-container">
                    <img 
                      src={project.projectImage} 
                      alt={project.title}
                      className="project-image"
                    />
                  </div>
                )}
                
                <div className="project-content">
                  <div className="project-header">
                    <h3 className="project-title">{project.title}</h3>
                    <span className="project-semester">{project.semester}</span>
                  </div>
                  
                  <p className="project-description">{project.description}</p>
                  
                  {/* <div className="project-technologies">
                    {project.technologies.map((tech, index) => (
                      <span key={index} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div> */}
                </div>
              </div>
            ))}
          </div>

          <div className="cta-center">
            <Link to="/project" className="btn-primary">
              Lihat Semua Proyek →
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="home-contact-section">
        <div className="page-container">
          <h2 className="section-title">Hubungi Saya</h2>
          <p className="section-subtitle">
            Jangan ragu untuk menghubungi saya atau kunjungi halaman contact untuk mengirim pesan
          </p>

          <div className="contact-details-grid">
            <div className="contact-detail-card">
            <img className="logo-contact" src="/assets/logo/mail.png" />
              <h3>Email</h3>
              <p>{PERSONAL_INFO.email}</p>
            </div>
            <div className="contact-detail-card">
            <img className="logo-contact" src="/assets/logo/whatsapp.png" />
              <h3>Telepon</h3>
              <p>{PERSONAL_INFO.phone}</p>
            </div>
            <div className="contact-detail-card">
            <img className="logo-contact" src="/assets/logo/map.png" />
              <h3>Lokasi</h3>
              <p>{PERSONAL_INFO.location}</p>
            </div>
          </div>

          {/* Social Media Links */}
          <div className="social-section">
            <h3 className="section-subtitle">Connect With Me</h3>
            <div className="social-links">
              {PERSONAL_INFO.socialMedia.instagram && (
                <a 
                  href={PERSONAL_INFO.socialMedia.instagram} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="social-link"
                >
                  <span className="social-icon">📷</span>
                  Instagram
                </a>
              )}
              {PERSONAL_INFO.socialMedia.github && (
                <a 
                  href={PERSONAL_INFO.socialMedia.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="social-link"
                >
                  <span className="social-icon">💻</span>
                  GitHub
                </a>
              )}
              {PERSONAL_INFO.socialMedia.youtube && (
                <a 
                  href={PERSONAL_INFO.socialMedia.youtube} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="social-link"
                >
                  <span className="social-icon">💼</span>
                  LinkedIn
                </a>
              )}
              {PERSONAL_INFO.socialMedia.twitter && (
                <a 
                  href={PERSONAL_INFO.socialMedia.twitter} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="social-link"
                >
                  <span className="social-icon">🐦</span>
                  Twitter
                </a>
              )}
            </div>
          </div>

          <div className="cta-center">
            <Link to="/contact" className="btn-primary">
              Kirim Pesan atau Isi Buku Tamu →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
