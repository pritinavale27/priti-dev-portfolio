import { motion } from 'framer-motion';
import './About.css';

export default function About() {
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
    <section className="about" id="about">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          About <span className="gradient-text">Me</span>
        </motion.h2>

        <motion.div
          className="about-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div className="about-card" variants={itemVariants}>
            <div className="card-header">
              <h3>Full Stack Developer</h3>
            </div>
            <p>
              I'm an MCA (Master of Computer Applications) student with a passion for building
              modern web applications. Currently specializing in the MERN stack (MongoDB, Express,
              React, Node.js), I focus on creating scalable, performant solutions that solve
              real-world problems.
            </p>
          </motion.div>

          <motion.div className="about-card" variants={itemVariants}>
            <div className="card-header">
              <h3>My Expertise</h3>
            </div>
            <p>
              I have hands-on experience with frontend technologies like React and modern CSS, and
              backend development with Node.js and databases like MongoDB. I'm always learning new
              technologies and best practices to create amazing user experiences.
            </p>
          </motion.div>

          <motion.div className="about-card" variants={itemVariants}>
            <div className="card-header">
              <h3>What I Do</h3>
            </div>
            <p>
              I build responsive websites, develop RESTful APIs, work with databases, and
              implement smooth animations and interactions. I focus on clean, maintainable code
              and excellent user experience.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
