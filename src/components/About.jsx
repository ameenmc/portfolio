import { motion } from 'framer-motion';
import styles from '../styles/App.module.css';

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.sectionHeader}>
        <span className={styles.sectionBadge} />
        <h2 className={styles.sectionTitle}>About Me</h2>
      </div>
      <motion.div
        className={`${styles.glassCard} ${styles.aboutGrid}`}
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        <div className={styles.aboutText}>
          <p>
            I am a B.Tech Computer Science and Engineering (Data Science) student at Jawaharlal College of Engineering, graduating in 2027.
          </p>
          <p>
            I enjoy building software solutions that solve real-world problems. My interests include web development, machine learning, and creating user-friendly applications.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
