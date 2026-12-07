import { useEffect } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import ScrollToTop from './components/ScrollToTop';
import { smoothScrollToId } from './utils/smoothScroll';
import ServiceMarquee from './components/ServiceMarquee';
import Hero from './sections/Hero';
import About from './sections/About';
import Specialties from './sections/Specialties';
import Pricing from './sections/Pricing';
import Portfolio from './sections/Portfolio';
import WorkProcess from './sections/WorkProcess';
import Testimonials from './sections/Testimonials';
import Contact from './sections/Contact';

export default function App() {
  useEffect(() => {
    const handleAnchorClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;

      const id = hash.slice(1);
      if (smoothScrollToId(id, 850)) {
        e.preventDefault();
        window.history.replaceState(null, '', hash);
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-primary">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ServiceMarquee />
        <About />
        <Specialties />
        <Pricing />
        <Portfolio />
        <WorkProcess />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
      <WhatsAppFloat />
      <ToastContainer
        position="top-right"
        autoClose={4500}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="dark"
        style={{ top: '5.25rem' }}
      />
    </div>
  );
}
