import { motion } from 'framer-motion';
import { FaBookOpen, FaDatabase, FaGraduationCap, FaLaptopCode, FaLayerGroup } from 'react-icons/fa';
import './Education.css';

const coursework = [
  { icon: <FaLaptopCode />, label: 'Programming' },
  { icon: <FaDatabase />, label: 'Database Systems' },
  { icon: <FaBookOpen />, label: 'Web Development' },
  { icon: <FaLayerGroup />, label: 'Data Structures' },
  { icon: <FaGraduationCap />, label: 'Software Engineering' },
];

function Education() {
  return (
    <section id="education" className="education">
      <div className="section-container">
        <p className="section-kicker">Education</p>
        <h2 className="section-title">Academic foundation in computer science.</h2>

        <div className="education__timeline">
          <motion.article
            className="education__item glass-card"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <div className="education__marker" aria-hidden="true">
              <FaGraduationCap />
            </div>
            <div>
              <span className="education__duration">Started 2080 BS - Expected completion 2084 BS</span>
              <h3>Bachelor of Science in Computer Science and Information Technology</h3>
              <p>BSc CSIT at Swastik College</p>
              <div className="education__coursework">
                {coursework.map((item) => (
                  <span key={item.label}>
                    {item.icon}
                    {item.label}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}

export default Education;
