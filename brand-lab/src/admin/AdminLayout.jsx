import { useState, useEffect, createContext, useContext } from 'react';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';
import {
  FaTachometerAlt, FaInbox, FaProjectDiagram, FaUsers,
  FaSignOutAlt, FaBars, FaTimes, FaSearch, FaBell, FaCogs
} from 'react-icons/fa';
import {
  dashboardAPI, inquiryAPI, serviceAPI, projectAPI, testimonialAPI
} from '../services/api';

const AdminContext = createContext(null);
export const useAdmin = () => useContext(AdminContext);

const AdminLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState({
    total_inquiries: 0, total_services: 0,
    total_projects: 0, total_testimonials: 0, new_inquiries: 0
  });
  const [inquiries, setInquiries] = useState([]);
  const [services, setServices] = useState([]);
  const [projects, setProjects] = useState([]);
  const [testimonials, setTestimonials] = useState([]);

  const adminUser = localStorage.getItem('adminUser') || 'Admin';

  useEffect(() => {
    if (!localStorage.getItem('accessToken')) {
      navigate('/admin/login');
      return;
    }
    fetchAllData();
  }, [navigate]);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      const [s, i, sv, p, t] = await Promise.all([
        dashboardAPI.getStats(),
        inquiryAPI.getAll(),
        serviceAPI.getAll(),
        projectAPI.getAll(),
        testimonialAPI.getAll(),
      ]);
      setStats(s.data.stats);
      setInquiries(i.data);
      setServices(sv.data);
      setProjects(p.data);
      setTestimonials(t.data);
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.clear();
        navigate('/admin/login');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    if (window.confirm('Logout?')) {
      localStorage.clear();
      navigate('/admin/login');
    }
  };

  const menuItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: <FaTachometerAlt /> },
    { name: 'Inquiries', path: '/admin/inquiries', icon: <FaInbox />, badge: stats.total_inquiries },
    { name: 'Services', path: '/admin/services', icon: <FaCogs />, badge: stats.total_services },
    { name: 'Projects', path: '/admin/projects', icon: <FaProjectDiagram />, badge: stats.total_projects },
    { name: 'Testimonials', path: '/admin/testimonials', icon: <FaUsers />, badge: stats.total_testimonials },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto" />
      </div>
    );
  }

  return (
    <AdminContext.Provider value={{
      stats, inquiries, services, projects, testimonials,
      adminUser, refreshData: fetchAllData
    }}>
      {/* ✅ h-screen + overflow-hidden - whole layout fixed */}
      <div className="h-screen bg-gray-50 flex overflow-hidden">

        {/* Mobile overlay */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/30 z-30 lg:hidden" 
            onClick={() => setSidebarOpen(false)} 
          />
        )}

        {/* ✅ SIDEBAR - Fixed height, no scroll with page */}
        <aside className={`fixed lg:relative inset-y-0 left-0 z-40 bg-white border-r border-gray-200 transition-all duration-300 
          ${sidebarOpen ? 'w-64' : 'w-0 lg:w-20'} 
          overflow-hidden shadow-sm h-screen flex-shrink-0`}>
          
          <div className="flex flex-col h-full">
            
            {/* Logo - Fixed at top */}
            <div className="p-5 border-b border-gray-200 flex-shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-500/25">
                  <span className="text-white font-bold text-lg">B</span>
                </div>
                {sidebarOpen && (
                  <div>
                    <h1 className="text-gray-900 text-sm font-bold whitespace-nowrap">THE BRAND LAB</h1>
                    <p className="text-gray-500 text-[10px] tracking-widest">ADMIN PANEL</p>
                  </div>
                )}
              </div>
            </div>

            {/* Menu - Scrollable only if too long */}
            <nav className="flex-1 p-3 space-y-1 overflow-y-auto min-h-0">
              {sidebarOpen && <p className="text-gray-400 text-[10px] font-bold tracking-widest uppercase px-4 pt-2 pb-1">Main Menu</p>}
              {menuItems.map((item) => {
                const active = location.pathname === item.path;
                return (
                  <button 
                    key={item.path} 
                    onClick={() => navigate(item.path)} 
                    title={!sidebarOpen ? item.name : undefined}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all relative group
                      ${active ? 'bg-blue-50 text-yellow-600 font-semibold border border-blue-100 shadow-sm' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}
                  >
                    {active && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-yellow-500 rounded-r-full" />}
                    <span className="text-base flex-shrink-0">{item.icon}</span>
                    {sidebarOpen && (
                      <>
                        <span className="flex-1 text-left text-sm">{item.name}</span>
                        {item.badge > 0 && (
                          <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${active ? 'bg-yellow-500 text-white' : 'bg-gray-200 text-gray-700'}`}>
                            {item.badge}
                          </span>
                        )}
                      </>
                    )}
                    {!sidebarOpen && (
                      <div className="absolute left-full ml-3 px-3 py-1.5 bg-gray-900 text-white text-xs rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50">
                        {item.name}
                      </div>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Logout - Fixed at bottom */}
            <div className="p-3 border-t border-gray-200 flex-shrink-0 bg-white">
              <button 
                onClick={handleLogout} 
                className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-red-600 hover:bg-red-50 transition-all"
              >
                <FaSignOutAlt className="flex-shrink-0" />
                {sidebarOpen && <span className="text-sm font-medium">Logout</span>}
              </button>
            </div>
          </div>
        </aside>

        {/* MAIN AREA - Scrollable */}
        <div className="flex-1 flex flex-col min-w-0 h-screen">
          
          {/* Header - Fixed at top */}
          <header className="bg-white border-b border-gray-200 px-6 py-3 shadow-sm flex-shrink-0 z-20">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 flex-1">
                <button 
                  onClick={() => setSidebarOpen(!sidebarOpen)} 
                  className="text-gray-600 text-xl p-2 hover:bg-gray-100 rounded-lg"
                >
                  {sidebarOpen ? <FaTimes /> : <FaBars />}
                </button>
                <div className="relative hidden md:block flex-1 max-w-md">
                  <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                  <input 
                    type="text" 
                    placeholder="Search..." 
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-4 py-2 text-gray-900 text-sm focus:border-blue-500 focus:bg-white focus:outline-none" 
                  />
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button className="relative p-2.5 hover:bg-gray-100 rounded-lg text-gray-600">
                  <FaBell className="text-lg" />
                  {(stats.new_inquiries || 0) > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white animate-pulse" />
                  )}
                </button>
                <div className="w-px h-8 bg-gray-200 hidden sm:block" />
                <div className="flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5">
                  <div className="w-8 h-8 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {adminUser.charAt(0).toUpperCase()}
                  </div>
                  <div className="hidden sm:block">
                    <p className="text-gray-900 text-sm font-semibold capitalize leading-tight">{adminUser}</p>
                    <p className="text-gray-500 text-xs">Admin</p>
                  </div>
                </div>
              </div>
            </div>
          </header>

          {/* Main content - Only this scrolls */}
          <main className="flex-1 p-6 overflow-y-auto">
            <Outlet />
          </main>
        </div>
      </div>
    </AdminContext.Provider>
  );
};

export default AdminLayout;