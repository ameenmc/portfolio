import { motion } from 'framer-motion';
import styles from '../styles/App.module.css';

const skills = [
  { name: 'Python', type: 'Programming Language' },
  { name: 'Java', type: 'Programming Language' },
  { name: 'C', type: 'Programming Language' },
  { name: 'JavaScript', type: 'Programming Language' },
  { name: 'React', type: 'Technology' },
  { name: 'SQL', type: 'Technology' },
  { name: 'Git', type: 'Tool' },
  { name: 'GitHub', type: 'Tool' },
  { name: 'Machine Learning', type: 'Technology' },
];

export default function Skills() {
  return (
    <section id="skills" className={styles.section}>
      <div className={styles.sectionHeader}>
        <span className={styles.sectionBadge} />
        <h2 className={styles.sectionTitle}>Skills</h2>
      </div>
      <div className={styles.skillGrid}>
        {skills.map((skill, index) => (
          <motion.div
            key={skill.name}
            className={`${styles.skillCard} ${styles.glassCard}`}
            whileHover={{ y: -10 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
          >
            <p className={styles.skillLabel}>{skill.name}</p>
            <p className={styles.skillDescription}>{skill.type}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
