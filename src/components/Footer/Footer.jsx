import { FaArrowUp, FaEnvelope, FaGithub, FaLinkedinIn } from 'react-icons/fa';
import './Footer.css';

function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="footer">
      <div className="section-container footer__inner">
        <div>
          <button className="footer__logo" type="button" onClick={scrollToTop} aria-label="Go to home">
            AK
          </button>
          <p>Designed and developed by Abhimanyu Karki.</p>
        </div>

        <div className="footer__socials" aria-label="Footer social links">
          <a href="https://github.com/Abishek-Karki" target="_blank" rel="noreferrer" aria-label="GitHub profile">
            <FaGithub />
          </a>
          <a href="mailto:abisekkarki345@gmail.com" aria-label="Email Abhimanyu">
            <FaEnvelope />
          </a>
          <a href="https://www.linkedin.com/in/abisek-karki-b821143ba" target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
            <FaLinkedinIn />
          </a>
          <button type="button" onClick={scrollToTop} aria-label="Back to top">
            <FaArrowUp />
          </button>
        </div>
      </div>
      <div className="footer__bottom">Copyright © {new Date().getFullYear()} Abhimanyu Karki. All rights reserved.</div>
    </footer>
  );
}

export default Footer;
