import { motion } from 'framer-motion';
import { FaCode, FaGraduationCap, FaMapMarkerAlt, FaUser } from 'react-icons/fa';
import developerWorkstation from '../../assets/images/developer-workstation.svg';
import './About.css';

const infoCards = [
  { icon: <FaUser />, label: 'Name', value: 'Abhimanyu Karki' },
  { icon: <FaGraduationCap />, label: 'Education', value: 'BSc CSIT, Swastik College' },
  { icon: <FaMapMarkerAlt />, label: 'Location', value: 'Kathmandu, Nepal' },
  { icon: <FaCode />, label: 'Passion', value: 'Technology, frontend, software' },
];

const counters = [
  { value: '3+', label: 'Projects' },
  { value: '2080-2084 BS', label: 'BSc CSIT Duration' },
  { value: '6+', label: 'Technologies' },
];

function About() {
  return (
    <section id="about" className="about">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
        >
          <p className="section-kicker">About Me</p>
          <h2 className="section-title">Curious student, focused builder.</h2>
          <p className="section-lead">
            I enjoy turning ideas into responsive, accessible, and visually polished web experiences while
            continuously improving my computer science fundamentals.
          </p>
        </motion.div>

        <div className="about__grid">
          <motion.div
            className="about__portrait glass-card"
            initial={{ opacity: 0, x: -34 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
          >
            <img src={developerWorkstation} alt="Illustration of a student developer working on a computer" />
          </motion.div>

          <motion.div
            className="about__content"
            initial={{ opacity: 0, x: 34 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
          >
            <p>
              I am currently pursuing a Bachelor of Science in Computer Science and Information Technology
              at Swastik College, with my bachelor journey starting in 2080 BS and expected to complete in
              2084 BS. My passion is learning modern technology, improving as a frontend developer, and
              building software that feels useful, clear, and meaningful. Football is also an important part
              of my life because it teaches me teamwork, discipline, and perseverance.
            </p>

            <div className="about__cards">
              {infoCards.map((card) => (
                <article className="about__card glass-card" key={card.label}>
                  <span>{card.icon}</span>
                  <div>
                    <h3>{card.label}</h3>
                    <p>{card.value}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="about__counters">
              {counters.map((counter) => (
                <div className="about__counter" key={counter.label}>
                  <strong>{counter.value}</strong>
                  <span>{counter.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
