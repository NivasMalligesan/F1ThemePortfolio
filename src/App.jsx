// src/App.js
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import TechStack from './pages/TechStack';
import Certificates from './pages/Certificates';
import Contact from './pages/Contact';
import './app.css';

// ✅ FIX: Navbar is rendered inside each page (Home already has it).
// Having it here AND in Home caused it to render TWICE.
// The individual pages (About, Projects, etc.) each need their own Navbar.
// Add <Navbar /> at the top of each page component, OR add it here and remove
// it from Home.jsx — pick one pattern. Below we add it globally here:
import Navbar from './components/Navbar';

function App() {
  return (
    <Router>
      <ScrollToTop />
      {/* ✅ Single global Navbar — remove <Navbar/> from Home.jsx if using this */}
      <Navbar />
      <Routes>
        <Route path="/"            element={<Home />} />
        <Route path="/about"       element={<About />} />
        <Route path="/projects"    element={<Projects />} />
        <Route path="/techstack"   element={<TechStack />} />
        <Route path="/certificates" element={<Certificates />} />
        <Route path="/contact"     element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;