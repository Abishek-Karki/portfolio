import { useEffect, useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import './Navbar.css';

const navItems = [
  { label: 'Home', target: 'home' },
  { label: 'About', target: 'about' },
  { label: 'Education', target: 'education' },
  { label: 'Skills', target: 'skills' },
  { label: 'Projects', target: 'projects' },
  { label: 'Contact', target: 'contact' },
];

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeTarget, setActiveTarget] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      let currentSection = navItems[0];
      for (const item of navItems) {
        const section = document.getElementById(item.target);
        if (section && section.offsetTop <= window.scrollY + 130) {
          currentSection = item;
        }
      }

      if (currentSection) {
        setActiveTarget(currentSection.target);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (target) => {
    document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setIsOpen(false);
  };

  return (
    <header className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
      <nav className="navbar__inner" aria-label="Primary navigation">
        <button className="navbar__logo" type="button" onClick={() => scrollToSection('home')} aria-label="Go to home">
          AK
        </button>

        <button
          className="navbar__toggle"
          type="button"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((current) => !current)}
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>

        <ul className={`navbar__links ${isOpen ? 'navbar__links--open' : ''}`}>
          {navItems.map((item) => (
            <li key={item.target}>
              <button
                type="button"
                className={`navbar__link ${activeTarget === item.target ? 'navbar__link--active' : ''}`}
                onClick={() => scrollToSection(item.target)}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
