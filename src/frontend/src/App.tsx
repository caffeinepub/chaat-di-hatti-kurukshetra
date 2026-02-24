import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AboutUs from './components/AboutUs';
import MenuHighlights from './components/MenuHighlights';
import Location from './components/Location';
import CustomerReviews from './components/CustomerReviews';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <AboutUs />
        <MenuHighlights />
        <Location />
        <CustomerReviews />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
