import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer'; // fixed: folder is "Footer" (capital F) on disk
import Seo from './components/Seo/Seo';
import ScrollToTop from './components/ScrollToTop/ScrollToTop';
import LegalPage from './components/LegalPage/LegalPage';
import WhatsAppButton from './components/WhatsAppButton/WhatsAppButton';
import Home from './pages/Home/Home';
import About from './pages/About/About';
import Trust from './pages/Trust/Trust';
import Contact from './pages/Contact/Contact';
import NotFound from './pages/NotFound/NotFound';
import HospitalHealthCare from './pages/Services/HospitalHealthCare'; // custom page
import CareEquipment from './pages/Services/CareEquipment'; // custom page
import DigitalTechnology from './pages/Services/DigitalTechnology'; // custom page
import { privacyPolicy, termsOfUse, disclaimer } from './data/legalContent';

export default function App() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Seo />
      <ScrollToTop />
      <Navbar />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services/hospital-healthcare" element={<HospitalHealthCare />} />
          <Route path="/services/care-equipment-facility" element={<CareEquipment />} />
          <Route path="/services/digital-technology" element={<DigitalTechnology />} />
          <Route path="/trust-credibility" element={<Trust />} />
          <Route path="/contact" element={<Contact />} />

          {/* Legal pages */}
          <Route path="/privacy-policy" element={<LegalPage data={privacyPolicy} />} />
          <Route path="/terms" element={<LegalPage data={termsOfUse} />} />
          <Route path="/disclaimer" element={<LegalPage data={disclaimer} />} />

          {/* Anything else */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />

      {/* Floating WhatsApp help button: fixed bottom-right, shown on every page */}
      <WhatsAppButton />
    </div>
  );
}