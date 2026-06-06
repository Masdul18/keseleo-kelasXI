import { useState, useEffect } from "react";
import { PERSONAL_INFO } from "../data";

function Contact() {
  // WAJIB: useState untuk form & daftar pesan
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [guestbookEntries, setGuestbookEntries] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Load guestbook entries from localStorage on mount
  useEffect(() => {
    const savedEntries = localStorage.getItem("guestbook");
    if (savedEntries) {
      setGuestbookEntries(JSON.parse(savedEntries));
    }
  }, []);

  // WAJIB: Auto-save form data to localStorage saat user mengetik
  useEffect(() => {
    localStorage.setItem("contactFormDraft", JSON.stringify(formData));
  }, [formData]);

  // Load draft form data on mount
  useEffect(() => {
    const savedDraft = localStorage.getItem("contactFormDraft");
    if (savedDraft) {
      setFormData(JSON.parse(savedDraft));
    }
  }, []);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      alert("Mohon lengkapi semua field!");
      return;
    }

    setIsSubmitting(true);

    // Create new guestbook entry
    const newEntry = {
      id: Date.now(),
      name: formData.name,
      email: formData.email,
      message: formData.message,
      date: new Date().toLocaleDateString("id-ID", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
    };

    // WAJIB: Update state dan localStorage
    const updatedEntries = [newEntry, ...guestbookEntries];
    setGuestbookEntries(updatedEntries);
    localStorage.setItem("guestbook", JSON.stringify(updatedEntries));

    // Clear form and draft
    setFormData({ name: "", email: "", message: "" });
    localStorage.removeItem("contactFormDraft");

    setIsSubmitting(false);
    alert("Terima kasih! Pesan Anda telah ditambahkan ke buku tamu.");
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Hubungi ane</h1>
      <p className="page-subtitle">komen bagus nggak cuyy</p>

      {/* Contact Form Section */}
      <section className="contact-form-section">
        <div className="contact-form-container">
          <h2 className="section-title">Kirim Pesan</h2>

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label htmlFor="name" className="form-label">
                Nama Lengkap
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-input"
                placeholder="Masukkan nama Anda"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="form-input"
                placeholder="email@example.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message" className="form-label">
                Pesan
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="form-textarea"
                placeholder="Tulis pesan Anda di sini..."
                rows="6"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="btn-submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Mengirim..." : "Kirim Pesan"}
            </button>
          </form>
        </div>
      </section>

      {/* Guestbook Section */}
      <section className="guestbook-section">
        <h2 className="section-title">Buku Tamu</h2>

        {guestbookEntries.length === 0 ? (
          <div className="guestbook-empty">
            <p>isi dulu euy 🙃👍</p>
          </div>
        ) : (
          <div className="guestbook-grid">
            {guestbookEntries.map((entry) => (
              <div key={entry.id} className="guestbook-card">
                <div className="guestbook-header">
                  <div className="guestbook-avatar">
                    {entry.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="guestbook-info">
                    <h4 className="guestbook-name">{entry.name}</h4>
                    <p className="guestbook-date">{entry.date}</p>
                  </div>
                </div>
                <p className="guestbook-message">{entry.message}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Contact Info Section */}
      <section className="contact-details-section">
        <h2 className="section-title">Informasi Kontak</h2>
        <div className="contact-details-grid">
          <div className="contact-detail-card">
            <span className="contact-detail-icon">
              <img className="logo-contact" src="/public/logo/mail.png" />
            </span>
            <h3>Email</h3>
            <p>{PERSONAL_INFO.email}</p>
          </div>
          <div className="contact-detail-card">
            <span className="contact-detail-icon">
              
                <img className="logo-contact" src="/public/logo/whatsapp.png" />
              

            </span>
            <h3>whatsapp</h3>
            <p>{PERSONAL_INFO.phone}</p>
          </div>
          <div className="contact-detail-card">
            <span className="contact-detail-icon">
              <img className="logo-contact" src="/public/logo/map.png"/>
            </span>
            <h3>Lokasi</h3>
            <p>{PERSONAL_INFO.location}</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
