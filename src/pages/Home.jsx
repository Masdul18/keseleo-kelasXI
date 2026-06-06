import { Link } from 'react-router-dom';
import Avatar from '../components/Avatar';
import { PERSONAL_INFO, QUICK_INFO } from '../data';

function Home() {
  return (
    <div className="page-container">
      {/* Hero Section */}
      <section className="hero-section">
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
            <Link to="/project" className="btn-primary">
              Lihat Proyek Saya
            </Link>
            <Link to="/contact" className="btn-secondary">
              Hubungi Saya
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Info Section */}
      <section className="quick-info-section">
        <div className="info-grid">
          {QUICK_INFO.map((info) => (
            <div key={info.id} className="info-card">
              <div className="info-icon">{info.icon}</div>
              <h3>{info.title}</h3>
              <p>{info.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Social Media Links */}
      <section className="social-section">
        <h2 className="section-title">Connect With Me</h2>
        <div className="social-links">
          {PERSONAL_INFO.socialMedia.instagram && (
            <a 
              href={PERSONAL_INFO.socialMedia.instagram} 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-link"
            >
              <img className="logo-contact" src="/public/logo/whatsapp.png" />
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
                <img className="logo-contact" src="/public/logo/whatsapp.png" />
              youtube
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
      </section>
    </div>
  );
}

export default Home;
