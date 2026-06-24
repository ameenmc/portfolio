import { motion } from 'framer-motion';
import styles from '../styles/App.module.css';

export default function Experience() {
  return (
    <section id="experience" className={styles.section}>
      <div className={styles.sectionHeader}>
        <span className={styles.sectionBadge} />
        <h2 className={styles.sectionTitle}>Experience</h2>
      </div>
      <motion.div
        className={`${styles.experienceCard} ${styles.glassCard}`}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
      >
        <h3 className={styles.experienceTitle}>CodeMe</h3>
        <div className={styles.timelineMeta}>
          <span>Trainer</span>
          <span>6 Months</span>
        </div>
        <p className={styles.experienceText}>
          Provided technical training and mentoring while strengthening software development and communication skills.
        </p>
      </motion.div>
    </section>
  );
}
