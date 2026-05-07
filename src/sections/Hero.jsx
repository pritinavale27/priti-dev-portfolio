import { motion } from 'framer-motion';
import './Hero.css';

export default function Hero() {
  const handleScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <section className="hero" id="home">
      <div className="hero-container">
        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="hero-text" variants={itemVariants}>
            <h1 className="hero-title">
              Full Stack <span className="gradient-text">Developer</span>
            </h1>
          </motion.div>

          <motion.p className="hero-description" variants={itemVariants}>
            I'm an MCA student specializing in MERN stack development. Passionate about building
            scalable web applications and creating seamless user experiences. Let's build something
            amazing together!
          </motion.p>

          <motion.div className="hero-buttons" variants={itemVariants}>
            <button
              className="btn btn-primary"
              onClick={() => handleScroll('projects')}
            >
              View Projects
            </button>
            <a
              href="#contact"
              className="btn btn-secondary"
              onClick={() => handleScroll('contact')}
            >
              Get in Touch
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <div className="floating-card">
            <motion.div
              className="card-content"
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <div className="code-snippet">
                <div className="line">
                  <span className="keyword">const</span> <span className="variable">developer</span>{' '}
                  <span className="operator">=</span> <span className="string">"Priti"</span>
                </div>
                <div className="line">
                  <span className="variable">developer</span>
                  <span className="dot">.</span>
                  <span className="method">skills</span>
                  <span className="dot">.</span>
                  <span className="method">push</span>(
                  <span className="string">"React"</span>,<span className="string">"Node"</span>)
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            className="glow-orb"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          />
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="scroll-indicator"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="scroll-arrow" />
      </motion.div>
    </section>
  );
}
