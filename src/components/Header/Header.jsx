import { Link } from "react-router-dom";
import styles from "./Header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <span className={styles.logo}>UserDash</span>
      <nav className={styles.nav}>
        <Link to="/dashboard" className={styles.navLink}>
          Dashboard
        </Link>
        <Link to="/profile" className={styles.navLink}>
          Profile
        </Link>
      </nav>
    </header>
  );
}
