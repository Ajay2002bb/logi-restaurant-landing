import styles from './Hero.module.css';
import hero from '../assets/hero_dining.webp';

export default function Hero() {
  return (
    <section className={styles.hero} id="home" aria-labelledby="hero-title">
      <div className={styles.copy}>
        <p className={styles.eyebrow}>THE LOGI TABLE</p>
        <h1 id="hero-title">Good food.<br />Better together.</h1>
        <p className={styles.intro}>Seasonal plates, thoughtful hospitality and room for everyone at the table.</p>
        <div className={styles.actions}>
          <a className={styles.primary} href="#menu">Explore our menu</a>
          <a className={styles.secondary} href="#reservations">Reserve a seat</a>
        </div>
      </div>
      <div className={styles.visual}>
        <span className={styles.tag}>FRESH • SEASONAL</span>
        <img src={hero} alt="Seasonal restaurant bowl with paneer, grains and vegetables" width="650" height="650" fetchpriority="high" />
      </div>
    </section>
  );
}
