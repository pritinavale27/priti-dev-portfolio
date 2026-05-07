import { motion } from 'framer-motion';
import { FaBriefcase } from 'react-icons/fa';
import './Experience.css';

export default function Experience() {
  const experiences = [
    {
      id: 1,
      title: 'Full Stack Developer Intern',
      company: 'Tech Company',
      duration: '3 months (Paid Internship)',
      description:
        'Developed and maintained full-stack web applications using React and Node.js. Implemented RESTful APIs, worked with MongoDB databases, and collaborated with senior developers.',
      responsibilities: [
        'Built responsive UI components using React and CSS',
        'Created RESTful APIs using Express.js and Node.js',
        'Designed and optimized MongoDB database schemas',
        'Implemented authentication and authorization systems',
        'Collaborated with team members using Git version control',
      ],
      technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'CSS', 'REST APIs'],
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
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section className="experience" id="experience">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Experience &amp; <span className="gradient-text">Timeline</span>
        </motion.h2>

        <motion.div
          className="experience-container"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {experiences.map((exp, index) => (
            <motion.div key={exp.id} className="experience-card" variants={itemVariants}>
              <div className="exp-timeline">
                <div className="timeline-dot" />
                {index < experiences.length - 1 && <div className="timeline-line" />}
              </div>

              <div className="exp-content">
                <div className="exp-header">
                  <div className="exp-icon">
                    <FaBriefcase />
                  </div>
                  <div>
                    <h3 className="exp-title">{exp.title}</h3>
                    <p className="exp-company">{exp.company}</p>
                  </div>
                </div>

                <p className="exp-duration">{exp.duration}</p>
                <p className="exp-description">{exp.description}</p>

                <div className="exp-responsibilities">
                  <h4 className="resp-title">Key Responsibilities:</h4>
                  <ul className="resp-list">
                    {exp.responsibilities.map((responsibility, idx) => (
                      <li key={idx} className="resp-item">
                        {responsibility}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="exp-tech">
                  <h4 className="tech-title">Technologies Used:</h4>
                  <div className="tech-list">
                    {exp.technologies.map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
