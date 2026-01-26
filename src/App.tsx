import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WelcomeSection from './components/WelcomeSection';
import ServicesSection from './components/ServicesSection';
import PortfolioSection from './components/PortfolioSection';
import AboutTeamSection from './components/AboutTeamSection';
import Footer from './components/Footer';
import CallButton from './components/CallButton';
import MobileAppButton from './components/MobileAppButton';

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
      {/* Floating Action Buttons */}
      <CallButton />
      <MobileAppButton />
    </div>
  );
}

export default App;
