// src/App.jsx - WITH PROTECTED ROUTES
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Home from './pages/Home.jsx';
import Services from './pages/Services.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Auth from './pages/Auth.jsx';
import Booking from './pages/Booking.jsx';
import SkinQuiz from './pages/SkinQuiz.jsx';

function App() {
  return (
    <Router>
      <div className="App">
        {/* Toast notifications */}
        <Toaster position="top-right" />
        
        {/* Navbar appears on all pages */}
        <Navbar />
        
        {/* Pages/Routes */}
        <Routes>
          {/* Public routes - anyone can access */}
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/skin-quiz" element={<SkinQuiz />} />
          
          {/* Protected route - only logged in users */}
          <Route 
            path="/booking" 
            element={
              <ProtectedRoute>
                <Booking />
              </ProtectedRoute>
            } 
          />
        </Routes>
        
        {/* Footer appears on all pages */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;