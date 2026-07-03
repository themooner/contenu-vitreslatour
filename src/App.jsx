import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import MobileCallBar from './components/MobileCallBar.jsx';
import Home from './pages/Home.jsx';
import ServicesPage from './pages/Services.jsx';
import ServiceDetail from './pages/ServiceDetail.jsx';
import Realisations from './pages/Realisations.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services/" element={<ServicesPage />} />
          <Route path="/services/:slug/" element={<ServiceDetail />} />
          <Route path="/realisations/" element={<Realisations />} />
          <Route path="/contact/" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <MobileCallBar />
    </div>
  );
}
