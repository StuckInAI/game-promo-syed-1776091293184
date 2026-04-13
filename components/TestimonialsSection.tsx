import styles from './TestimonialsSection.module.css';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Health Coach',
    avatar: '👩',
    text: 'GreenLeaf has completely transformed the way I eat. The produce is incredibly fresh and the delivery is always on time!',
    rating: 5,
  },
  {
    name: 'Mike Thompson',
    role: 'Chef & Food Blogger',
    avatar: '👨‍🍳',
    text: 'As a chef, quality is everything. GreenLeaf consistently delivers the most vibrant, flavorful ingredients I have ever used.',
    rating: 5,
  },
  {
    name: 'Emily Chen',
    role: 'Nutritionist',
    avatar: '👩‍⚕️',
    text: 'I recommend GreenLeaf to all my clients. Knowing the produce is organic and sustainably sourced gives me real peace of mind.',
    rating: 5,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className={styles.stars}>
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className={styles.star}>★</span>
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.sectionHeader}>
          <span className={styles.tag}>Testimonials</span>
          <h2 className={styles.title}>What Our Customers Say</h2>
          <p className={styles.subtitle}>Don't take our word for it — hear from our happy customers.</p>
        </div>
        <div className={styles.grid}>
          {testimonials.map((t) => (
            <div key={t.name} className={styles.card}>
              <Stars count={t.rating} />
              <p className={styles.text}>"{t.text}"</p>
              <div className={styles.author}>
                <span className={styles.avatar}>{t.avatar}</span>
                <div>
                  <div className={styles.authorName}>{t.name}</div>
                  <div className={styles.authorRole}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
