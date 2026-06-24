import { motion } from 'framer-motion';
import styles from '../styles/App.module.css';

export default function Hero() {
  return (
    <section id="home" className={`${styles.section} ${styles.heroWrapper}`}>
      <div className={styles.heroContainer}>
        <motion.div
          className={styles.heroPanel}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        >
          <p className={styles.sectionBadge}>Hello, I'm</p>
          <h1 className={styles.heroTitle}>Mohammed Ameen MC</h1>
          <p className={styles.heroSubtitle}>Software Developer</p>
          <p className={styles.heroSubtitle}>
            Passionate Software Developer specializing in web development, machine learning, and modern software solutions.
          </p>
          <div className={styles.heroButtons}>
            <a className={styles.primaryButton} href="#projects">
              View Projects
            </a>
            <a className={styles.secondaryButton} href="#contact">
              Contact Me
            </a>
            <a className={styles.secondaryButton} href="/resume.pdf" target="_blank" rel="noreferrer">
              Download Resume
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
