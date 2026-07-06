import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaDownload, FaEnvelope, FaGithub, FaLinkedinIn } from 'react-icons/fa';
import developerWorkstation from '../../assets/images/developer-workstation.svg';
import './Hero.css';

const roles = ['Computer Science Student', 'Frontend Developer', 'JavaScript Enthusiast', 'Future Software Engineer'];

function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState('');

  const scrollToSection = (target) => {
    document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let charIndex = 0;
    setTypedText('');

    const typingTimer = window.setInterval(() => {
      charIndex += 1;
      setTypedText(currentRole.slice(0, charIndex));
      if (charIndex === currentRole.length) {
        window.clearInterval(typingTimer);
        window.setTimeout(() => setRoleIndex((index) => (index + 1) % roles.length), 1400);
      }
    }, 70);

    return () => window.clearInterval(typingTimer);
  }, [roleIndex]);

  return (
    <section className="hero" id="home">
      <div className="hero__blob hero__blob--one" />
      <div className="hero__blob hero__blob--two" />
      <div className="hero__particles" aria-hidden="true" />

      <div className="section-container hero__grid">
        <motion.div
          className="hero__content"
          initial={{ opacity: 0, x: -32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <p className="hero__eyebrow">Hello, I'm</p>
          <h1>Abhimanyu Karki</h1>
          <p className="hero__typing" aria-live="polite">
            {typedText}
            <span />
          </p>
          <p className="hero__bio">
            I am a BSc CSIT student passionate about technology, frontend development, and learning how modern
            software is built. Football has taught me teamwork, discipline, and perseverance, and I bring that
            same mindset into creating useful, polished, and impactful web projects.
          </p>

          <div className="hero__actions">
            <button className="primary-button" type="button" onClick={() => scrollToSection('projects')}>
              View Projects
            </button>
            <a className="secondary-button" href="/resume.pdf" download>
              <FaDownload aria-hidden="true" /> Download Resume
            </a>
            <button className="ghost-button" type="button" onClick={() => scrollToSection('contact')}>
              Contact Me
            </button>
          </div>

          <div className="hero__socials" aria-label="Social links">
            <a href="https://github.com/Abishek-Karki" target="_blank" rel="noreferrer" aria-label="GitHub profile">
              <FaGithub />
            </a>
            <a href="mailto:abisekkarki345@gmail.com" aria-label="Email Abhimanyu">
              <FaEnvelope />
            </a>
            <a href="https://www.linkedin.com/in/abisek-karki-b821143ba" target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
              <FaLinkedinIn />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
        >
          <motion.div
            className="hero__image-ring"
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <img src={developerWorkstation} alt="Illustration of a student developer working on a computer" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
