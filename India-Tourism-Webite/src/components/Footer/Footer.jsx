import './Footer.css';

function Footer() {
  const handleSubmit = (event) => {
    event.preventDefault();
    alert('Thanks for subscribing!');
    event.target.reset();
  };

  return (
    <footer className="custom-footer">
      <div className="footer-section">
        <h3>Connect with us</h3>

        <ul className="social-links">
          <li>
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook
            </a>
          </li>

          <li>
            <a
              href="https://twitter.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Twitter
            </a>
          </li>

          <li>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
          </li>
        </ul>
      </div>

      <div className="footer-section">
        <h3>Contact us</h3>
        <p>Email: contact@incredibleindia.com</p>
        <p>Phone: +91 123 456 7890</p>
      </div>

      <div className="footer-section">
        <h3>Newsletter</h3>
        <p>Subscribe for updates and offers.</p>

        <form className="newsletter-form" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Your email"
            aria-label="Your email"
            required
          />

          <button type="submit">Subscribe</button>
        </form>
      </div>
    </footer>
  );
}

export default Footer;