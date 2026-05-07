import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import './Projects.css';

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Real Estate Platform',
      description:
        'A comprehensive real estate web application built with React and Node.js. Features include property listings, filtering, user authentication, and booking system.',
      image: 'https://via.placeholder.com/400x250/1a1f3a/00d4ff?text=Real+Estate',
      tech: ['React', 'Node.js', 'MongoDB', 'Express.js', 'CSS'],
      github: 'https://github.com',
      live: 'https://example.com',
    },
    {
      id: 2,
      title: 'Spotify Clone',
      description:
        'A music streaming application inspired by Spotify. Features include music player, playlist management, and user authentication with modern UI.',
      image: 'https://via.placeholder.com/400x250/1a1f3a/00d4ff?text=Spotify+Clone',
      tech: ['React', 'Firebase', 'Tailwind CSS', 'Redux', 'Framer Motion'],
      github: 'https://github.com',
      live: 'https://example.com',
    },
    {
      id: 3,
      title: 'Portfolio Website',
      description:
        'A modern, responsive portfolio website showcasing skills and projects. Built with React, Vite, and pure CSS with smooth animations.',
      image: 'https://via.placeholder.com/400x250/1a1f3a/00d4ff?text=Portfolio',
      tech: ['React', 'Vite', 'CSS', 'Framer Motion', 'React Icons'],
      github: 'https://github.com',
      live: 'https://example.com',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section className="projects" id="projects">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Featured <span className="gradient-text">Projects</span>
        </motion.h2>

        <motion.div
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projects.map((project) => (
            <motion.div key={project.id} className="project-card" variants={itemVariants}>
              <div className="project-image-wrapper">
                <img src={project.image} alt={project.title} className="project-image" />
                <div className="project-overlay">
                  <div className="overlay-buttons">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                      <FaGithub /> Code
                    </a>
                    <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                      <FaExternalLinkAlt /> Live Demo
                    </a>
                  </div>
                </div>
              </div>

              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-tech">
                  {project.tech.map((tech) => (
                    <span key={tech} className="tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
