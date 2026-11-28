
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  Phone,
} from 'lucide-react'

import './Footer.css'

function SocialIcon({ type }) {
  if (type === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5"
          fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="4"
          fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="17.5" cy="6.8" r="1.1" fill="currentColor" />
      </svg>
    )
  }

  if (type === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path fill="currentColor" d="M5.2 8.4a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM3.5 10h3.4v10H3.5zM9 10h3.3v1.4h.1a3.6 3.6 0 0 1 3.2-1.7c3.4 0 4 2.2 4 5.1V20h-3.5v-4.6c0-1.1 0-2.6-1.6-2.6s-1.9 1.2-1.9 2.5V20H9z" />
      </svg>
    )
  }

  if (type === 'youtube') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path fill="currentColor" d="M23 7.1a3 3 0 0 0-2.1-2.2C19 4.4 12 4.4 12 4.4s-7 0-8.9.5A3 3 0 0 0 1 7.1a31 31 0 0 0-.5 4.9 31 31 0 0 0 .5 4.9 3 3 0 0 0 2.1 2.2c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.2 31 31 0 0 0 .5-4.9 31 31 0 0 0-.5-4.9ZM9.7 15.5v-7l6 3.5z" />
      </svg>
    )
  }

  if (type === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path fill="currentColor" d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.2H7.6V13h2.7v8z" />
      </svg>
    )
  }

  return null
}

const socialLinks = [
  {
    name: 'Instagram',
    type: 'instagram',
    url: 'https://www.instagram.com/notagoodphysio?bqrl=MWRkMTBoY2VzcGkwag%3D%3D',
  },
  {
    name: 'LinkedIn',
    type: 'linkedin',
    url: 'https://www.linkedin.com/company/YOUR_HANDLE/',
  },
  {
    name: 'YouTube',
    type: 'youtube',
    url: 'https://www.youtube.com/@YOUR_HANDLE',
  },
  {
    name: 'Facebook',
    type: 'facebook',
    url: 'https://www.facebook.com/YOUR_HANDLE/',
  },
]

function Footer() {
  return (
    <footer className="site-footer">

      <div className="footer-container">

        {/* BRAND AND NAVIGATION */}

        <div className="footer-main">

          <div className="footer-brand">

            <a href="/" className="footer-logo">
              notagood<span>physio</span>
            </a>

            <p>
              Understanding the human body.
              Exploring the science of movement.
              Building knowledge for better rehabilitation.
            </p>

            <span className="footer-brand-caption">
              KNOWLEDGE WITH PURPOSE.
            </span>

            {/* SOCIAL MEDIA */}

            <div className="footer-social-section">
              <span className="footer-social-heading">
                FOLLOW OUR JOURNEY
              </span>

              <div className="footer-social-links">
                {socialLinks.map((social) => (
                  <a
                    key={social.type}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit NOTAGOODPHYSIO on ${social.name}`}
                    className="footer-social-link"
                  >
                    <SocialIcon type={social.type} />
                  </a>
                ))}
              </div>
            </div>

          </div>

          {/* NAVIGATION */}

          <div className="footer-navigation">

            <div className="footer-column">
              <span className="footer-column-heading">
                EXPLORE
              </span>

              <a href="#anatomy">Anatomy Lab</a>
              <a href="#knowledge">Knowledge Universe</a>
              <a href="#philosophy">Our Philosophy</a>
              <a href="#platform">Our Platform</a>
            </div>

            <div className="footer-column">
              <span className="footer-column-heading">
                LEARN
              </span>

              <a href="/students">For Students</a>
              <a href="/students/subjects-syllabus">
                Subjects & Syllabus
              </a>
              <a href="#knowledge">Movement Science</a>
              <a href="#anatomy">Explore Anatomy</a>
            </div>

            <div className="footer-column">
              <span className="footer-column-heading">
                THE BRAND
              </span>

              <a href="#philosophy">About Our Approach</a>
              <a href="#platform">Our Mission</a>
              <a href="#top">Back to Top</a>
            </div>

          </div>

        </div>

        {/* CONTACT SECTION */}

        <div className="footer-contact">

          <div className="footer-contact-heading">
            <span>LET'S CONNECT</span>

            <h3>Have something in mind?</h3>

            <p>
              Questions, collaborations or just want to say hello?
              We'd love to hear from you.
            </p>
          </div>

          <div className="footer-contact-details">

            <a
              href="mailto:YOUR_EMAIL@example.com"
              className="footer-contact-item"
            >
              <span className="footer-contact-icon">
                <Mail size={20} />
              </span>

              <span>
                <small>EMAIL US</small>
                <strong>AMIRAZAM2298@GMAIL.COM</strong>
              </span>

              <ArrowUpRight size={18} />
            </a>

            <a
              href="tel:+918404865111"
              className="footer-contact-item"
            >
              <span className="footer-contact-icon">
                <Phone size={20} />
              </span>

              <span>
                <small>CALL US</small>
                <strong>+91 8404865111</strong>
              </span>

              <ArrowUpRight size={18} />
            </a>

          </div>

        </div>

        {/* BRAND FEATURE STRIP */}

        <div className="footer-feature-strip">
          <span>ANATOMY</span>
          <span className="footer-feature-cross">×</span>
          <span>SCIENCE</span>
          <span className="footer-feature-cross">×</span>
          <span>MOVEMENT</span>
          <span className="footer-feature-cross">×</span>
          <span>REHABILITATION</span>
        </div>

        {/* EDUCATIONAL DISCLAIMER */}

        <div className="footer-disclaimer">
          <span>AN IMPORTANT NOTE</span>

          <p>
            Content on NOTAGOODPHYSIO is intended for educational
            and informational purposes. It is not a substitute
            for individual professional medical advice, diagnosis
            or treatment.
          </p>
        </div>

        {/* COPYRIGHT */}

        <div className="footer-bottom">

          <div className="footer-copyright">
            <span className="copyright-symbol">©</span>

            <span>
              {new Date().getFullYear()} NOTAGOODPHYSIO.
              ALL RIGHTS RESERVED.
            </span>
          </div>

          <span className="footer-bottom-tagline">
            BUILT FOR THE CURIOUS.
          </span>

          <a href="#top" className="footer-back-top">
            BACK TO TOP
            <ArrowRight size={16} />
          </a>

        </div>

      </div>

    </footer>
  )
}

export default Footer
