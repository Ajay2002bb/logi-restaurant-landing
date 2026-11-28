import { useState } from 'react';
import styles from './Header.module.css';
import logo from '../assets/logo.svg';
const links = [{ label: 'Home', href: '#home' }, { label: 'About', href: '#about' }, { label: 'Menu', href: '#menu' }, { label: 'Reservations', href: '#reservations' }];
export default function Header() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);
  return <header className={styles.header}><div className={styles.inner}>
    <a className={styles.brand} href="#home" aria-label="Logi Restaurant home" onClick={closeMenu}><img src={logo} alt="Logi Restaurant" width="132" height="42" /></a>
    <button className={styles.menuToggle} type="button" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen((value) => !value)}><span /><span /><span /></button>
    <nav id="site-navigation" className={`${styles.navigation} ${open ? styles.open : ''}`} aria-label="Main navigation">{links.map((link) => <a key={link.href} href={link.href} onClick={closeMenu}>{link.label}</a>)}<a className={styles.navCta} href="#reservations" onClick={closeMenu}>Book a table</a></nav>
  </div></header>;
}
