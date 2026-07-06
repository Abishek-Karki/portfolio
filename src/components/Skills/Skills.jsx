import { motion } from 'framer-motion';
import { FaCode, FaCss3Alt, FaGitAlt, FaHtml5, FaJsSquare, FaLaptopCode, FaLightbulb, FaPalette, FaReact } from 'react-icons/fa';
import './Skills.css';

const skills = [
  { icon: <FaHtml5 />, name: 'HTML5', level: 88 },
  { icon: <FaCss3Alt />, name: 'CSS3', level: 84 },
  { icon: <FaJsSquare />, name: 'JavaScript', level: 78 },
  { icon: <FaLaptopCode />, name: 'Responsive Design', level: 86 },
  { icon: <FaCode />, name: 'Frontend Development', level: 80 },
  { icon: <FaGitAlt />, name: 'Git & GitHub', level: 62, note: 'Learning tools' },
];

const interests = [
  { icon: <FaLaptopCode />, title: 'Frontend Development' },
  { icon: <FaCode />, title: 'Responsive Websites' },
  { icon: <FaReact />, title: 'React Learning' },
  { icon: <FaPalette />, title: 'UI Design' },
  { icon: <FaLightbulb />, title: 'Problem Solving' },
];

function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="section-container">
        <p className="section-kicker">Skills & Interests</p>
        <h2 className="section-title">Tools I use to build clean web experiences.</h2>

        <div className="skills__grid">
          {skills.map((skill, index) => (
            <motion.article
              className="skills__card glass-card"
              key={skill.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              <div className="skills__icon">{skill.icon}</div>
              <div className="skills__heading">
                <h3>{skill.name}</h3>
                <span>{skill.note || `${skill.level}%`}</span>
              </div>
              <div className="skills__bar" aria-label={`${skill.name} progress ${skill.level} percent`}>
                <motion.span
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.1 }}
                />
              </div>
            </motion.article>
          ))}
        </div>

        <div className="interests" aria-label="Areas of interest">
          {interests.map((interest, index) => (
            <motion.article
              className="interests__card glass-card"
              key={interest.title}
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.04 }}
            >
              <span>{interest.icon}</span>
              <h3>{interest.title}</h3>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
