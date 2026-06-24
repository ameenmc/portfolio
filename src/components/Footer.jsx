import styles from '../styles/App.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>Copyright © 2026 Mohammed Ameen MC</p>
      <div className={styles.footerLinks}>
        <a className={styles.footerButton} href="#home">
          Back to top
        </a>
      </div>
    </footer>
  );
}
