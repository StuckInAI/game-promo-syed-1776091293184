'use client';
import { useState } from 'react';
import styles from './ProductsSection.module.css';

type Product = {
  id: number;
  name: string;
  category: string;
  price: string;
  emoji: string;
  badge?: string;
};

const products: Product[] = [
  { id: 1, name: 'Organic Spinach', category: 'Vegetables', price: '$3.99', emoji: '🥬', badge: 'Popular' },
  { id: 2, name: 'Fresh Lemons', category: 'Fruits', price: '$2.49', emoji: '🍋', badge: 'New' },
  { id: 3, name: 'Avocados', category: 'Fruits', price: '$5.99', emoji: '🥑' },
  { id: 4, name: 'Broccoli', category: 'Vegetables', price: '$2.99', emoji: '🥦', badge: 'Sale' },
  { id: 5, name: 'Apples', category: 'Fruits', price: '$4.49', emoji: '🍎' },
  { id: 6, name: 'Carrots', category: 'Vegetables', price: '$1.99', emoji: '🥕', badge: 'Popular' },
  { id: 7, name: 'Honey', category: 'Pantry', price: '$8.99', emoji: '🍯', badge: 'New' },
  { id: 8, name: 'Olive Oil', category: 'Pantry', price: '$12.99', emoji: '🫙' },
];

const categories = ['All', 'Fruits', 'Vegetables', 'Pantry'];

export default function ProductsSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [cart, setCart] = useState<number[]>([]);

  const filtered = activeCategory === 'All' ? products : products.filter((p) => p.category === activeCategory);

  function addToCart(id: number) {
    setCart((prev) => [...prev, id]);
  }

  function isInCart(id: number) {
    return cart.includes(id);
  }

  return (
    <section className={styles.section} id="products">
      <div className={styles.inner}>
        <div className={styles.sectionHeader}>
          <span className={styles.tag}>Fresh Picks</span>
          <h2 className={styles.title}>Our Products</h2>
          <p className={styles.subtitle}>Browse our wide selection of fresh, organic products.</p>
        </div>
        <div className={styles.filters}>
          {categories.map((cat) => (
            <button
              key={cat}
              className={`${styles.filterBtn} ${activeCategory === cat ? styles.filterBtnActive : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className={styles.grid}>
          {filtered.map((product) => (
            <div key={product.id} className={styles.card}>
              {product.badge && (
                <span className={styles.badge}>{product.badge}</span>
              )}
              <div className={styles.emojiWrap}>
                <span className={styles.emoji}>{product.emoji}</span>
              </div>
              <div className={styles.cardBody}>
                <span className={styles.category}>{product.category}</span>
                <h3 className={styles.name}>{product.name}</h3>
                <div className={styles.cardFooter}>
                  <span className={styles.price}>{product.price}</span>
                  <button
                    className={`${styles.addBtn} ${isInCart(product.id) ? styles.addedBtn : ''}`}
                    onClick={() => addToCart(product.id)}
                    disabled={isInCart(product.id)}
                  >
                    {isInCart(product.id) ? '✓ Added' : '+ Cart'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {cart.length > 0 && (
          <div className={styles.cartBar}>
            <span>🛒 {cart.length} item{cart.length > 1 ? 's' : ''} in cart</span>
            <button className={styles.checkoutBtn}>Checkout</button>
          </div>
        )}
      </div>
    </section>
  );
}
