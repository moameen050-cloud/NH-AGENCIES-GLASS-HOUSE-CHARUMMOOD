import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Trust from './components/Trust';
import LocationContact from './components/LocationContact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FCFAF7] text-[#33312C] font-sans selection:bg-[#C5A028]/30 selection:text-[#1A1917] overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Trust />
        <LocationContact />
      </main>
      <Footer />
    </div>
  );
}

