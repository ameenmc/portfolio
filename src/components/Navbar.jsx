import { FaGithub, FaLinkedin } from 'react-icons/fa';
import styles from '../styles/App.module.css';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.navInner}>
        <a className={styles.logo} href="#home">
          AMEEN
        </a>
        <div className={styles.navLinks}>
          {navItems.map((item) => (
            <a key={item.href} className={styles.navLink} href={item.href}>
              {item.label}
            </a>
          ))}
        </div>
        <div className={styles.footerLinks}>
          <a href="https://github.com/ameenmc" target="_blank" rel="noreferrer" className={styles.navLink} aria-label="GitHub">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/mohammed-ameen-a8aa89379/" target="_blank" rel="noreferrer" className={styles.navLink} aria-label="LinkedIn">
            <FaLinkedin />
          </a>
        </div>
      </div>
    </nav>
  );
}
