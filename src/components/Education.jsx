import { motion } from 'framer-motion';
import styles from '../styles/App.module.css';

export default function Education() {
  return (
    <section id="education" className={styles.section}>
      <div className={styles.sectionHeader}>
        <span className={styles.sectionBadge} />
        <h2 className={styles.sectionTitle}>Education</h2>
      </div>
      <div className={styles.timeline}>
        <motion.div
          className={`${styles.timelineCard} ${styles.glassCard}`}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75 }}
        >
          <h3 className={styles.educationTitle}>B.Tech Computer Science and Engineering (Data Science)</h3>
          <div className={styles.timelineMeta}>
            <span>Jawaharlal College of Engineering</span>
            <span>Graduation Year: 2027</span>
          </div>
          <p className={styles.educationText}>
            Focused on building robust software systems, data-driven applications, and learning modern engineering best practices.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
