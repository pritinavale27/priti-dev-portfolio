import { motion } from 'framer-motion';
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNode,
  FaDatabase,
  FaGithub,
  FaPython,
} from 'react-icons/fa';
import { SiExpress, SiMongodb, SiSupabase, SiFirebase } from 'react-icons/si';
import './Skills.css';

export default function Skills() {
  const skills = [
    {
      name: 'HTML',
      icon: FaHtml5,
      color: '#FF5722',
      level: 95,
    },
    {
      name: 'CSS',
      icon: FaCss3Alt,
      color: '#2196F3',
      level: 90,
    },
    {
      name: 'JavaScript',
      icon: FaJs,
      color: '#FFC107',
      level: 90,
    },
    {
      name: 'React',
      icon: FaReact,
      color: '#61DAFB',
      level: 88,
    },
    {
      name: 'Node.js',
      icon: FaNode,
      color: '#68A063',
      level: 85,
    },
    {
      name: 'Express.js',
      icon: SiExpress,
      color: '#90C53F',
      level: 85,
    },
    {
      name: 'MongoDB',
      icon: SiMongodb,
      color: '#13AA52',
      level: 88,
    },
    {
      name: 'Supabase',
      icon: SiSupabase,
      color: '#3ECF8E',
      level: 82,
    },
    {
      name: 'Firebase',
      icon: SiFirebase,
      color: '#FFCA28',
      level: 80,
    },
    {
      name: 'REST APIs',
      icon: FaDatabase,
      color: '#00D4FF',
      level: 87,
    },
    {
      name: 'GitHub',
      icon: FaGithub,
      color: '#FFFFFF',
      level: 92,
    },
    {
      name: 'Python',
      icon: FaPython,
      color: '#3776AB',
      level: 85,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section className="skills" id="skills">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Technical <span className="gradient-text">Skills</span>
        </motion.h2>

        <motion.div
          className="skills-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {skills.map((skill) => {
            const IconComponent = skill.icon;
            return (
              <motion.div
                key={skill.name}
                className="skill-card"
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="skill-icon-wrapper">
                  <IconComponent className="skill-icon" style={{ color: skill.color }} />
                </div>
                <h3 className="skill-name">{skill.name}</h3>
                <div className="skill-progress">
                  <motion.div
                    className="progress-bar"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
                    viewport={{ once: true }}
                  />
                </div>
                <p className="skill-level">{skill.level}%</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
