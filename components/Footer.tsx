import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer} id="contact">
      <div className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.logoIcon}>🌿</span>
          <span className={styles.logoText}>GreenLeaf</span>
          <p className={styles.tagline}>Fresh, organic, and natural products delivered to your door.</p>
        </div>
        <div className={styles.links}>
          <h4 className={styles.linksTitle}>Quick Links</h4>
          <a href="#" className={styles.link}>Home</a>
          <a href="#products" className={styles.link}>Products</a>
          <a href="#about" className={styles.link}>About Us</a>
          <a href="#contact" className={styles.link}>Contact</a>
        </div>
        <div className={styles.contact}>
          <h4 className={styles.linksTitle}>Contact Us</h4>
          <p className={styles.contactItem}>📍 123 Green Lane, Nature City</p>
          <p className={styles.contactItem}>📞 +1 (800) 123-4567</p>
          <p className={styles.contactItem}>✉️ hello@greenleaf.com</p>
        </div>
      </div>
      <div className={styles.bottom}>
        <p>© {new Date().getFullYear()} GreenLeaf. All rights reserved.</p>
      </div>
    </footer>
  );
}
