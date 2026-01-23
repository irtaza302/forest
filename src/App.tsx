import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WelcomeSection from './components/WelcomeSection';
import ServicesSection from './components/ServicesSection';
import PortfolioSection from './components/PortfolioSection';
import AboutTeamSection from './components/AboutTeamSection';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <div className="smooth-scroll">
      <Navbar />
      <Hero />
      <WelcomeSection />
      <ServicesSection />
      <PortfolioSection />
      <AboutTeamSection />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
