import styles from './MenuPreview.module.css';
import paneer from '../assets/menu_paneer.webp';
import pasta from '../assets/menu_pasta.webp';
import harvest from '../assets/menu_harvest.webp';

const dishes = [
  { name: 'Charred Paneer Bowl', description: 'Grilled paneer, aromatic grains and vibrant herbs. Contains milk.', image: paneer, alt: 'Charred paneer with grains and fresh green herbs' },
  { name: 'Garden Pesto Pasta', description: 'Fresh basil pesto, tender pasta and seasonal greens. Contains wheat and nuts.', image: pasta, alt: 'Garden pesto pasta with basil and green vegetables' },
  { name: 'Spiced Harvest Plate', description: 'Roasted seasonal vegetables and gently spiced rice.', image: harvest, alt: 'Roasted seasonal vegetables and rice on a harvest plate' },
];

export default function MenuPreview() {
  return (
    <section className={styles.menu} id="menu" aria-labelledby="menu-title">
      <div className={styles.container}>
        <h2 id="menu-title">A taste of what we love</h2>
        <p className={styles.intro}>A few favourites from our seasonal kitchen.</p>
        <div className={styles.grid}>
          {dishes.map((dish) => (
            <article className={styles.card} key={dish.name}>
              <img src={dish.image} alt={dish.alt} width="650" height="650" loading="lazy" decoding="async" />
              <div className={styles.details}><h3>{dish.name}</h3><p>{dish.description}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
