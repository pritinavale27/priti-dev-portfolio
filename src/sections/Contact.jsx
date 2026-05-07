import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa';
import './Contact.css';

export default function Contact() {
  const contactLinks = [
    {
      icon: FaEnvelope,
      label: 'Email',
      value: 'pritinavale365@gmail.com',
      link: 'mailto:pritinavale365@gmail.com',
      color: '#FF5722',
    },
    {
      icon: FaPhone,
      label: 'Phone',
      value: '+91 7721885035',
      link: 'tel:+917721885035',
      color: '#4CAF50',
    },
    {
      icon: FaGithub,
      label: 'GitHub',
      value: 'https://github.com/pritinavale27',
      link: 'https://github.com/pritinavale27',
      color: '#FFFFFF',
    },
    {
      icon: FaLinkedin,
      label: 'LinkedIn',
      value: 'www.linkedin.com/in/priti-navale-045699243',
      link: 'https://www.linkedin.com/in/priti-navale-045699243',
      color: '#0A66C2',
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
    <section className="contact" id="contact">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Get in <span className="gradient-text">Touch</span>
        </motion.h2>

        <motion.p
          className="contact-subtitle"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Have a question or want to collaborate? Feel free to reach out. I'm always interested in
          hearing about new projects and opportunities.
        </motion.p>

        <motion.div
          className="contact-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {contactLinks.map((contact) => {
            const IconComponent = contact.icon;
            return (
              <motion.a
                key={contact.label}
                href={contact.link}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card"
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="contact-icon" style={{ borderColor: contact.color }}>
                  <IconComponent style={{ color: contact.color }} />
                </div>
                <h3 className="contact-label">{contact.label}</h3>
                <p className="contact-value">{contact.value}</p>
              </motion.a>
            );
          })}
        </motion.div>

        {/* Contact Form */}
        <motion.div
          className="contact-form-container"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <h3 className="form-title">Send me a Message</h3>
          <form className="contact-form">
            <div className="form-group">
              <input
                type="text"
                placeholder="Your Name"
                required
                className="form-input"
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                placeholder="Your Email"
                required
                className="form-input"
              />
            </div>
            <div className="form-group">
              <input
                type="text"
                placeholder="Subject"
                required
                className="form-input"
              />
            </div>
            <div className="form-group">
              <textarea
                placeholder="Message"
                rows="5"
                required
                className="form-input"
              ></textarea>
            </div>
            <motion.button
              type="submit"
              className="btn btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Send Message
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
