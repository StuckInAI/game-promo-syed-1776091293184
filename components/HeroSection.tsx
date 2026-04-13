import styles from './HeroSection.module.css';

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <div className={styles.content}>
          <span className={styles.badge}>🌱 100% Organic & Natural</span>
          <h1 className={styles.title}>
            Fresh from <span className={styles.highlight}>Nature</span> to Your Table
          </h1>
          <p className={styles.subtitle}>
            Discover premium organic produce, sustainably sourced and delivered fresh to your doorstep. Live healthier, greener, and happier.
          </p>
          <div className={styles.actions}>
            <a href="#products" className={styles.primaryBtn}>Shop Now</a>
            <a href="#about" className={styles.secondaryBtn}>Learn More</a>
          </div>
          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statNum}>500+</span>
              <span className={styles.statLabel}>Products</span>
            </div>
            <div className={styles.statDivider}></div>
            <div className={styles.stat}>
              <span className={styles.statNum}>20k+</span>
              <span className={styles.statLabel}>Customers</span>
            </div>
            <div className={styles.statDivider}></div>
            <div className={styles.stat}>
              <span className={styles.statNum}>50+</span>
              <span className={styles.statLabel}>Farms</span>
            </div>
          </div>
        </div>
        <div className={styles.visual}>
          <div className={styles.circle}>
            <span className={styles.bigEmoji}>🥦</span>
          </div>
          <div className={styles.floatBadge1}>🍋 Fresh Lemons</div>
          <div className={styles.floatBadge2}>🌾 Farm to Fork</div>
        </div>
      </div>
      <div className={styles.wave}>
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="#FFFDF0" />
        </svg>
      </div>
    </section>
  );
}
