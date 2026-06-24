import { motion } from 'framer-motion';
import styles from '../styles/App.module.css';

export default function LoadingScreen() {
  return (
    <motion.div
      className={styles.loadingOverlay}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className={styles.loadingBox}
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span />
        <span />
        <span />
      </motion.div>
    </motion.div>
  );
}
