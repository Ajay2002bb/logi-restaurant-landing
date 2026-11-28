import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import MenuPreview from './components/MenuPreview.jsx';
import RegistrationForm from './components/RegistrationForm.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <a className="skipLink" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content">
        <Hero />
        <About />
        <MenuPreview />
        <RegistrationForm />
      </main>
      <Footer />
    </>
  );
}
