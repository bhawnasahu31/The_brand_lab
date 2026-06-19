import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { FloatingWhatsApp } from 'react-floating-whatsapp';
import 'react-toastify/dist/ReactToastify.css';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ScrollToTop from './components/ScrollToTop';
import ServiceDetail from './pages/ServiceDetail';
import AdminLogin from './pages/AdminLogin';
import ProtectedRoute from './components/ProtectedRoute';

import AdminLayout from './admin/AdminLayout';
import Dashboard from './admin/Dashboard';
import Inquiries from './admin/Inquiries';
import AdminServices from './admin/AdminServices';
import Projects from './admin/Projects';
import Testimonials from './admin/Testimonials';

function App() {
  return (
    <BrowserRouter>
      <ToastContainer 
        position="top-right" 
        autoClose={4000} 
        hideProgressBar={false} 
        newestOnTop 
        closeOnClick 
        draggable 
        pauseOnHover 
        theme="colored" 
      />
      <ScrollToTop />

      <Routes>
        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="inquiries" element={<Inquiries />} />
          <Route path="services" element={<AdminServices />} />
          <Route path="projects" element={<Projects />} />
          <Route path="testimonials" element={<Testimonials />} />
        </Route>

        {/* Public Routes */}
        <Route path="/*" element={
          <div className="relative min-h-screen">
            <Navbar />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/service/:serviceId" element={<ServiceDetail />} />
              </Routes>
            </main>
            <Footer />

            {/* ✅ Floating WhatsApp - sirf public pages pe */}
            <FloatingWhatsApp
              phoneNumber="919993333303"
              accountName="The Brand Lab"
              avatar="/logo2.png"
              statusMessage="Typically replies within 5 minutes"
              chatMessage="Hello 👋 Welcome to The Brand Lab! How can we help you today?"
              placeholder="Type a message..."
              allowEsc
              allowClickAway
              notification
              notificationSound
            />
          </div>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;