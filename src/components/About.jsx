import styles from './About.module.css';
import seasonal from '../assets/seasonal.svg';
import crafted from '../assets/crafted.svg';
import gather from '../assets/gather.svg';

const benefits = [
  { title: 'Seasonal first', description: 'Ingredients chosen for freshness and flavour.', icon: seasonal },
  { title: 'Carefully crafted', description: 'Comforting plates prepared with attention.', icon: crafted },
  { title: 'Made for gathering', description: 'Welcoming tables for every occasion.', icon: gather },
];

export default function About() {
  return (
    <section className={styles.about} id="about" aria-labelledby="about-title">
      <div className={styles.container}>
        <h2 id="about-title">Why guests come back</h2>
        <div className={styles.cards}>
          {benefits.map((benefit) => (
            <article className={styles.card} key={benefit.title}>
              <span className={styles.icon}><img src={benefit.icon} alt="" width="52" height="52" /></span>
              <div><h3>{benefit.title}</h3><p>{benefit.description}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
