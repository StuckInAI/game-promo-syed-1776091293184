import styles from './FeaturesSection.module.css';

const features = [
  {
    icon: '🌿',
    title: '100% Organic',
    desc: 'All our products are certified organic, free from harmful pesticides and chemicals.',
  },
  {
    icon: '🚚',
    title: 'Fast Delivery',
    desc: 'Same-day delivery available. Fresh produce at your doorstep within hours.',
  },
  {
    icon: '💰',
    title: 'Best Prices',
    desc: 'We work directly with farmers to bring you the freshest produce at unbeatable prices.',
  },
  {
    icon: '🤝',
    title: 'Farmer Support',
    desc: 'We partner with local farms to support sustainable agriculture and fair wages.',
  },
];

export default function FeaturesSection() {
  return (
    <section className={styles.section} id="about">
      <div className={styles.inner}>
        <div className={styles.sectionHeader}>
          <span className={styles.tag}>Why Us?</span>
          <h2 className={styles.title}>Why Choose GreenLeaf?</h2>
          <p className={styles.subtitle}>We are committed to quality, sustainability, and your wellbeing.</p>
        </div>
        <div className={styles.grid}>
          {features.map((f) => (
            <div key={f.title} className={styles.card}>
              <div className={styles.iconWrap}>
                <span className={styles.icon}>{f.icon}</span>
              </div>
              <h3 className={styles.cardTitle}>{f.title}</h3>
              <p className={styles.cardDesc}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
