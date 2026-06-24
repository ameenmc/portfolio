import { motion } from 'framer-motion';
import styles from '../styles/App.module.css';

const projects = [
  {
    title: 'Task Management System',
    tech: ['React', 'JavaScript'],
    description:
      'A productivity application that helps users organize daily activities, track completed tasks, and monitor overall task completion progress.',
    features: ['Add tasks', 'Mark tasks completed', 'Progress tracking', 'Responsive interface'],
  },
  {
    title: 'Borrow Trust',
    tech: ['Flutter', 'Machine Learning'],
    description:
      'A fraud detection application that identifies fake loan links shared through social media platforms and helps users avoid scams.',
    features: ['Link analysis', 'Fraud detection', 'User alerts', 'Secure interface'],
  },
];

export default function Projects() {
  return (
    <section id="projects" className={styles.section}>
      <div className={styles.sectionHeader}>
        <span className={styles.sectionBadge} />
        <h2 className={styles.sectionTitle}>Projects</h2>
      </div>
      <div className={styles.projectGrid}>
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            className={`${styles.projectCard} ${styles.glassCard}`}
            whileHover={{ y: -10 }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: index * 0.12 }}
          >
            <h3 className={styles.projectTitle}>{project.title}</h3>
            <div className={styles.projectTech}>
              {project.tech.map((tag) => (
                <span key={tag} className={styles.techBadge}>
                  {tag}
                </span>
              ))}
            </div>
            <p className={styles.projectDescription}>{project.description}</p>
            <ul className={styles.projectDescription}>
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
