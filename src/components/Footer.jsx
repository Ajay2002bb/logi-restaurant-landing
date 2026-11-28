import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div><p className={styles.brand}>LOGI RESTAURANT</p><p>Seasonal dining, warmly served.</p><p className={styles.meta}>hello@logirestaurant.example <span aria-hidden="true">•</span> Open Tue–Sun, 12:00–22:00</p></div>
        <nav aria-label="Footer navigation"><a href="#menu">Menu</a><span aria-hidden="true">•</span><a href="mailto:hello@logirestaurant.example">Contact</a><span aria-hidden="true">•</span><a href="#reservation-privacy">Privacy</a></nav>
      </div>
    </footer>
  );
}
