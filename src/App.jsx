import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Packages from './components/Packages';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-background-dark text-white selection:bg-primary selection:text-white">
      <Header />
      <main>
        <Hero />
        <About />
        <Packages />
        <Gallery />
        <Reviews />
        <BookingForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;
