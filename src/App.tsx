import { AnimatePresence } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';
import { About } from './components/About';
import { AndroidApp } from './components/AndroidApp';
import { BackToTop } from './components/BackToTop';
import { CursorGlow } from './components/CursorGlow';
import { Footer } from './components/Footer';
import { Gallery } from './components/Gallery';
import { Hero } from './components/Hero';
import { Loader } from './components/Loader';
import { Navbar } from './components/Navbar';
import { Order } from './components/Order';
import { Process } from './components/Process';
import { Services } from './components/Services';
import type { OrderServiceSelection, ServiceId } from './config/site';
import { LanguageProvider } from './context/LanguageContext';

function Site() {
  const [selectedService, setSelectedService] = useState<OrderServiceSelection>('');

  const handleSelectService = useCallback((id: ServiceId) => {
    setSelectedService(id);
    window.requestAnimationFrame(() => {
      document.getElementById('order')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-ink-950">
      <CursorGlow />
      <Navbar />
      <main id="main">
        <Hero />
        <Services onSelectService={handleSelectService} />
        <Gallery />
        <About />
        <Process />
        <Order selectedService={selectedService} onServiceChange={setSelectedService} />
        <AndroidApp />
      </main>
      <Footer onSelectService={handleSelectService} />
      <BackToTop />
    </div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const handleLoaderFinish = useCallback(() => setLoading(false), []);

  useEffect(() => {
    if (loading) document.body.classList.add('no-scroll');
    else document.body.classList.remove('no-scroll');
    return () => document.body.classList.remove('no-scroll');
  }, [loading]);

  return (
    <LanguageProvider>
      <AnimatePresence>
        {loading ? <Loader key="loader" onFinish={handleLoaderFinish} /> : null}
      </AnimatePresence>
      {!loading ? <Site /> : null}
    </LanguageProvider>
  );
}
