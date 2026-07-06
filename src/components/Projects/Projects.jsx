import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import footballImage from '../../assets/images/project-football.svg';
import weatherImage from '../../assets/images/project-weather.svg';
import loksewaImage from '../../assets/images/project-loksewa.svg';
import './Projects.css';

const projects = [
  {
    title: 'Football Match Simulator',
    status: 'Featured Learning Project',
    description:
      'A football simulation web app focused on match flow, tournament structure, team statistics, and an interactive responsive interface.',
    technologies: ['React', 'JavaScript', 'CSS'],
    features: ['Built interactive match simulation screens', 'Designed tournament and team-stat views', 'Practiced responsive React component structure'],
    image: footballImage,
    github: '',
    demo: '',
  },
  {
    title: 'Weather Prediction System',
    status: 'Academic Web App',
    description: 'A Django-based weather information system with dynamic rendering, structured pages, and a clean user-focused interface.',
    technologies: ['Django', 'Python', 'HTML', 'CSS', 'JavaScript'],
    features: ['Created forecast display pages', 'Connected backend-rendered data with frontend views', 'Improved layout clarity across screen sizes'],
    image: weatherImage,
    github: '',
    demo: '',
  },
  {
    title: 'Loksewa Tayari Website',
    status: 'Currently Under Development',
    description:
      'An online educational platform for Loksewa students with study materials, practice questions, and organized learning resources.',
    technologies: ['Education Platform', 'Web App', 'Responsive UI'],
    features: ['Planning organized study-resource sections', 'Designing practice question flows', 'Building toward a student-friendly learning dashboard'],
    image: loksewaImage,
    github: '',
    demo: '',
  },
];

function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="section-container">
        <p className="section-kicker">Projects</p>
        <h2 className="section-title">Selected work and learning projects.</h2>
        <p className="section-lead">
          These projects reflect my interest in interactive interfaces, practical web systems, and useful learning tools.
        </p>

        <div className="projects__grid">
          {projects.map((project, index) => (
            <motion.article
              className="projects__card glass-card"
              key={project.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.07 }}
              whileHover={{ y: -10, scale: 1.01 }}
            >
              <div className="projects__image">
                <img src={project.image} alt={`${project.title} project preview`} />
                {project.status && <span>{project.status}</span>}
              </div>
              <div className="projects__body">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="projects__badges">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
                <ul className="projects__features">
                  {project.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <div className="projects__actions">
                  {project.github ? (
                    <a className="secondary-button" href={project.github} target="_blank" rel="noreferrer">
                      <FaGithub aria-hidden="true" /> Repository
                    </a>
                  ) : (
                    <span className="projects__action-disabled">
                      <FaGithub aria-hidden="true" /> Repo coming soon
                    </span>
                  )}
                  {project.demo ? (
                    <a className="ghost-button" href={project.demo} target="_blank" rel="noreferrer">
                      <FaExternalLinkAlt aria-hidden="true" /> Live Demo
                    </a>
                  ) : (
                    <span className="projects__action-disabled projects__action-disabled--ghost">
                      <FaExternalLinkAlt aria-hidden="true" /> Demo coming soon
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
