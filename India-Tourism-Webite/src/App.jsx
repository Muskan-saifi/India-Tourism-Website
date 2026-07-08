import { BrowserRouter, Routes, Route } from 'react-router-dom';

import CustomNavbar from './components/Navbar/CustomNavbar';
import HeroCarousel from './components/HeroCarousel/HeroCarousel';
import Footer from './components/Footer/Footer';
import ContactForm from './components/ContactForm/ContactForm';

import DestinationDetail from './components/Destination/DestinationDetail';

import Home from './pages/Home';
import Travel from './pages/Travel';
import Destinations from './pages/Destinations';
import Experience from './pages/Experience';

function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        {/* Navbar Component */}
        <CustomNavbar />

        <main className="main-content">
          {/* Carousel har page par show hoga */}
          <HeroCarousel />

          <Routes>
            {/* Home Page */}
            <Route path="/" element={<Home />} />

            {/* Explore Dropdown Pages */}
            <Route path="/travel" element={<Travel />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/experience" element={<Experience />} />

            {/* Contact Page */}
            <Route path="/contact" element={<ContactForm />} />

            {/* Single Destination Detail Page */}
            <Route
              path="/destination/:id"
              element={<DestinationDetail />}
            />

            {/* Wrong URL Page */}
            <Route
              path="*"
              element={
                <section className="not-found">
                  <h2>404 - Page Not Found</h2>
                  <p>The page you are looking for does not exist.</p>
                </section>
              }
            />
          </Routes>
        </main>

        {/* Footer Component */}
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;