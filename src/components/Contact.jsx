import { FaEnvelope, FaPhoneAlt, FaGithub, FaLinkedin } from 'react-icons/fa';
import { motion } from 'framer-motion';
import styles from '../styles/App.module.css';

const contactItems = [
  {
    icon: <FaEnvelope />,
    label: 'Email',
    value: 'ameenmc678@gmail.com',
    href: 'mailto:ameenmc678@gmail.com',
  },
  {
    icon: <FaPhoneAlt />,
    label: 'Phone',
    value: '9544396627',
    href: 'tel:9544396627',
  },
  {
    icon: <FaGithub />,
    label: 'GitHub',
    value: 'github.com/ameenmc',
    href: 'https://github.com/ameenmc',
  },
  {
    icon: <FaLinkedin />,
    label: 'LinkedIn',
    value: 'linkedin.com/in/mohammed-ameen-a8aa89379',
    href: 'https://www.linkedin.com/in/mohammed-ameen-a8aa89379/',
  },
];

export default function Contact() {
  return (
    <section id="contact" className={styles.section}>
      <div className={styles.sectionHeader}>
        <span className={styles.sectionBadge} />
        <h2 className={styles.sectionTitle}>Contact</h2>
      </div>
      <div className={styles.contactGrid}>
        <motion.div
          className={`${styles.contactPanel} ${styles.glassCard}`}
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <form className={styles.contactForm} onSubmit={(event) => event.preventDefault()}>
            <input type="text" placeholder="Name" className={styles.formInput} aria-label="Name" />
            <input type="email" placeholder="Email" className={styles.formInput} aria-label="Email" />
            <textarea placeholder="Message" className={styles.formTextarea} aria-label="Message" />
            <button type="submit" className={styles.submitButton}>
              Send Message
            </button>
          </form>
        </motion.div>
        <motion.div
          className={`${styles.contactPanel} ${styles.glassCard}`}
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <div className={styles.contactInfo}>
            {contactItems.map((item) => (
              <a key={item.label} href={item.href} target="_blank" rel="noreferrer" className={styles.contactItem}>
                <span>{item.icon}</span>
                <div>
                  <p>{item.label}</p>
                  <p className={styles.contactLink}>{item.value}</p>
                </div>
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
