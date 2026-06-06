import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import LoadingBar from './components/LoadingBar';
import HomePage from './pages/HomePage';
import About from './pages/About';
import Project from './pages/Project';
import Contact from './pages/Contact';

function AppContent() {
  const location = useLocation();

  return (
    <div className="app">
      <LoadingBar />
      <Navbar />
      <ScrollToTop />
      <main className="main-content">
        <div key={location.pathname} className="page-wrapper">
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<About />} />
            <Route path="/project" element={<Project />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
