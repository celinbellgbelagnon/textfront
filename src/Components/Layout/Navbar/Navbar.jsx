import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Navbar.module.css';

function Navbar() {
  return (
    <nav className={styles.navbar}>
      <ul className={styles.navList}>
        <li>
          <Link to="/" className={styles.navLink}>Accueil</Link>
        </li>
        <li>
          <Link to="/service" className={styles.navLink}>Services</Link>
        </li>
        <li>
          <Link to="/contact" className={styles.navLink}>Contact</Link>
        </li>
        <li>
          <Link to="/login" className={styles.navLink}>Connexion</Link>
        </li>
        <li>
          <Link to="/signup" className={styles.navLink}>Inscription</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
