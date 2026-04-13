'use client';
import { useState } from 'react';
import styles from './NewsletterSection.module.css';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  }

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.content}>
          <span className={styles.icon}>📬</span>
          <h2 className={styles.title}>Get Fresh Deals in Your Inbox</h2>
          <p className={styles.subtitle}>Subscribe to our newsletter and get exclusive offers, seasonal recipes, and farm updates.</p>
          {!submitted ? (
            <form className={styles.form} onSubmit={handleSubmit}>
              <input
                type="email"
                placeholder="Enter your email address"
                className={styles.input}
                value={email}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className={styles.submitBtn}>Subscribe</button>
            </form>
          ) : (
            <div className={styles.successMsg}>
              <span>🎉</span> Thanks for subscribing! Check your inbox for a welcome gift.
            </div>
          )}
          <p className={styles.note}>No spam, ever. Unsubscribe anytime.</p>
        </div>
      </div>
    </section>
  );
}
