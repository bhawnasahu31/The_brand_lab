import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FaTachometerAlt, FaInbox, FaProjectDiagram, FaUsers, 
  FaSignOutAlt, FaBars, FaTimes, FaChartLine,
  FaPlus, FaEdit, FaTrash, FaImage, FaStar, FaChevronUp,
  FaSearch, FaBell
} from 'react-icons/fa';
import { 
  dashboardAPI, inquiryAPI, projectAPI, testimonialAPI 
} from '../services/api';

const SERVICES = [
  { id: 'acp-elevation', name: 'ACP Elevation' },
  { id: 'outdoor-advertising', name: 'Outdoor Advertising' },
  { id: 'transit-media', name: 'Transit Media' },
  { id: 'signage-work', name: 'Signage Work' },
  { id: 'printing-solutions', name: 'Printing Solutions' },
  { id: 'newspaper-advertising', name: 'Newspaper Advertising' },
  { id: 'radio-ads', name: 'Radio Ads' },
  { id: 'electronic-media', name: 'Electronic Media' },
  { id: 'airport-branding', name: 'Airport Branding' },
  { id: 'mall-branding', name: 'Mall Branding' },
  { id: 'event-management', name: 'Event Management' },
  { id: 'digital-marketing', name: 'Digital Marketing' },
  { id: 'customize-work', name: 'Other Customize Work' },
];

const AdminPanel = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(true);
  
  const [stats, setStats] = useState({ total_inquiries: 0, total_projects: 0, total_testimonials: 0 });
  const [inquiries, setInquiries] = useState([]);
  const [projects, setProjects] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);

  const adminUser = localStorage.getItem('adminUser') || 'Admin';

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (!token) {
      navigate('/admin/login');
      return;
    }
    fetchAllData();
  }, []);

  useEffect(() => {
    setShowForm(false);
    setEditItem(null);
  }, [activeTab]);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      const [statsRes, inquiriesRes, projectsRes, testimonialsRes] = await Promise.all([
        dashboardAPI.getStats(),
        inquiryAPI.getAll(),
        projectAPI.getAll(),
        testimonialAPI.getAll(),
      ]);
      setStats(statsRes.data.stats);
      setInquiries(inquiriesRes.data);
      setProjects(projectsRes.data);
      setTestimonials(testimonialsRes.data);
    } catch (err) {
      console.error('Error:', err);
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

  const handleAddNew = () => {
    setEditItem(null);
    setShowForm(true);
    setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 100);
  };

  const handleEdit = (item) => {
    setEditItem(item);
    setShowForm(true);
    setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 100);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditItem(null);
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setEditItem(null);
    fetchAllData();
  };

  const menuItems = [
    { id: 'dashboard', name: 'Dashboard', icon: <FaTachometerAlt /> },
    { id: 'inquiries', name: 'Inquiries', icon: <FaInbox />, badge: stats.total_inquiries },
    { id: 'projects', name: 'Projects', icon: <FaProjectDiagram />, badge: stats.total_projects },
    { id: 'testimonials', name: 'Testimonials', icon: <FaUsers />, badge: stats.total_testimonials },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      
      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-40 bg-white border-r border-gray-200 transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-0 lg:w-20'} overflow-hidden shadow-sm`}>
        <div className="flex flex-col h-full">
          
          {/* Logo */}
          <div className="p-5 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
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

          {/* Menu */}
          <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all ${
                  activeTab === item.id
                    ? 'bg-blue-50 text-blue-600 font-semibold border border-blue-100'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <span className="text-base flex-shrink-0">{item.icon}</span>
                {sidebarOpen && (
                  <>
                    <span className="flex-1 text-left text-sm">{item.name}</span>
                    {item.badge > 0 && (
                      <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                        activeTab === item.id ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </button>
            ))}
          </nav>

          {/* Logout */}
          <div className="p-3 border-t border-gray-200">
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

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Bar */}
        <header className="bg-white border-b border-gray-200 px-6 py-3 sticky top-0 z-30 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 flex-1">
              <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-gray-600 text-xl p-2 hover:bg-gray-100 rounded-lg">
                {sidebarOpen ? <FaTimes /> : <FaBars />}
              </button>
              
              {/* Search */}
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
              {/* Notifications */}
              <button className="relative p-2 hover:bg-gray-100 rounded-lg text-gray-600">
                <FaBell />
                {stats.new_inquiries > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                )}
              </button>

              {/* User */}
              <div className="flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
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

        {/* Page Content */}
        <main className="flex-1 p-6 overflow-y-auto">
          
          {activeTab === 'dashboard' && (
            <DashboardSection stats={stats} adminUser={adminUser} />
          )}
          
          {activeTab === 'inquiries' && (
            <InquiriesSection 
              inquiries={inquiries} 
              showForm={showForm}
              editItem={editItem}
              onAdd={handleAddNew}
              onEdit={handleEdit}
              onCloseForm={handleFormClose}
              onSuccess={handleFormSuccess}
              onRefresh={fetchAllData}
            />
          )}
          
          {activeTab === 'projects' && (
            <ProjectsSection 
              projects={projects}
              showForm={showForm}
              editItem={editItem}
              onAdd={handleAddNew}
              onEdit={handleEdit}
              onCloseForm={handleFormClose}
              onSuccess={handleFormSuccess}
              onRefresh={fetchAllData}
            />
          )}
          
          {activeTab === 'testimonials' && (
            <TestimonialsSection 
              testimonials={testimonials}
              showForm={showForm}
              editItem={editItem}
              onAdd={handleAddNew}
              onEdit={handleEdit}
              onCloseForm={handleFormClose}
              onSuccess={handleFormSuccess}
              onRefresh={fetchAllData}
            />
          )}
        </main>
      </div>
    </div>
  );
};

// ============================================
// DASHBOARD SECTION
// ============================================
const DashboardSection = ({ stats, adminUser }) => {
  const statsCards = [
    { label: 'Total Inquiries', value: stats.total_inquiries, icon: <FaInbox />, color: 'blue' },
    { label: 'Total Projects', value: stats.total_projects, icon: <FaProjectDiagram />, color: 'green' },
    { label: 'Testimonials', value: stats.total_testimonials, icon: <FaUsers />, color: 'purple' },
    { label: 'New Inquiries', value: stats.new_inquiries || 0, icon: <FaChartLine />, color: 'orange' },
  ];

  const colorMap = {
    blue: 'bg-blue-50 text-blue-600 border-blue-100',
    green: 'bg-green-50 text-green-600 border-green-100',
    purple: 'bg-purple-50 text-purple-600 border-purple-100',
    orange: 'bg-orange-50 text-orange-600 border-orange-100',
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">
          Welcome back, <span className="text-blue-600 capitalize">{adminUser}</span>
        </h1>
        <p className="text-gray-600 text-sm">Here's your business overview</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statsCards.map((stat, i) => (
          <div key={i} className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className={`w-11 h-11 rounded-lg flex items-center justify-center text-lg border ${colorMap[stat.color]}`}>
                {stat.icon}
              </div>
              <span className="text-green-600 text-xs font-semibold bg-green-50 px-2 py-1 rounded">+12%</span>
            </div>
            <p className="text-gray-500 text-sm mb-1">{stat.label}</p>
            <h3 className="text-gray-900 text-2xl font-bold">{stat.value}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

// ============================================
// INQUIRIES SECTION
// ============================================
const InquiriesSection = ({ inquiries, showForm, editItem, onAdd, onEdit, onCloseForm, onSuccess, onRefresh }) => {
  const handleDelete = async (id) => {
    if (!window.confirm('Delete this inquiry?')) return;
    try {
      await inquiryAPI.delete(id);
      onRefresh();
    } catch (err) {
      alert('Failed to delete');
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await inquiryAPI.update(id, { status });
      onRefresh();
    } catch (err) {
      alert('Failed to update');
    }
  };

  const statusColors = {
    new: 'bg-blue-50 text-blue-700 border-blue-200',
    contacted: 'bg-yellow-50 text-yellow-700 border-yellow-200',
    closed: 'bg-green-50 text-green-700 border-green-200',
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">Inquiries</h1>
          <p className="text-gray-600 text-sm">{inquiries.length} total inquiries</p>
        </div>
        {!showForm && (
          <button
            onClick={onAdd}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg shadow-sm transition text-sm"
          >
            <FaPlus className="text-xs" /> Add Inquiry
          </button>
        )}
      </div>

      {showForm && (
        <InquiryForm item={editItem} onClose={onCloseForm} onSuccess={onSuccess} />
      )}

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        {inquiries.length === 0 ? (
          <div className="text-center py-16">
            <FaInbox className="text-gray-300 text-5xl mx-auto mb-3" />
            <p className="text-gray-500">No inquiries yet</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr className="text-gray-600 text-xs uppercase tracking-wider">
                  <th className="text-left py-3 px-4 font-semibold">Name</th>
                  <th className="text-left py-3 px-4 font-semibold">Contact</th>
                  <th className="text-left py-3 px-4 font-semibold">Service</th>
                  <th className="text-left py-3 px-4 font-semibold">Status</th>
                  <th className="text-right py-3 px-4 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {inquiries.map((inq) => (
                  <tr key={inq.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-semibold text-sm">
                          {inq.name.charAt(0).toUpperCase()}
                        </div>
                        <span className="text-gray-900 font-medium text-sm">{inq.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <p className="text-gray-700 text-sm">{inq.email}</p>
                      <p className="text-gray-500 text-xs">{inq.phone || 'N/A'}</p>
                    </td>
                    <td className="py-3 px-4 text-gray-700 text-sm">{inq.service}</td>
                    <td className="py-3 px-4">
                      <select
                        value={inq.status}
                        onChange={(e) => handleStatusChange(inq.id, e.target.value)}
                        className={`text-xs px-3 py-1 rounded-md border cursor-pointer ${statusColors[inq.status]} capitalize font-semibold`}
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="closed">Closed</option>
                      </select>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => onEdit(inq)} className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg">
                          <FaEdit className="text-sm" />
                        </button>
                        <button onClick={() => handleDelete(inq.id)} className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg">
                          <FaTrash className="text-sm" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

// ============================================
// PROJECTS SECTION
// ============================================
const ProjectsSection = ({ projects, showForm, editItem, onAdd, onEdit, onCloseForm, onSuccess, onRefresh }) => {
  const handleDelete = async (id) => {
    if (!window.confirm('Delete this project?')) return;
    try {
      await projectAPI.delete(id);
      onRefresh();
    } catch (err) {
      alert('Failed to delete');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">Projects</h1>
          <p className="text-gray-600 text-sm">{projects.length} total projects</p>
        </div>
        {!showForm && (
          <button
            onClick={onAdd}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg shadow-sm transition text-sm"
          >
            <FaPlus className="text-xs" /> Add Project
          </button>
        )}
      </div>

      {showForm && (
        <ProjectForm item={editItem} onClose={onCloseForm} onSuccess={onSuccess} />
      )}

      {projects.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-xl p-16 text-center">
          <FaProjectDiagram className="text-gray-300 text-5xl mx-auto mb-3" />
          <p className="text-gray-500">No projects yet. Click "Add Project" to get started.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map(p => (
            <div key={p.id} className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow">
              {p.image_url && (
                <div className="h-44 overflow-hidden bg-gray-100">
                  <img src={p.image_url} alt={p.title} className="w-full h-full object-cover" />
                </div>
              )}
              <div className="p-4">
                <span className="text-blue-600 text-[10px] font-bold tracking-widest uppercase">{p.service_display || p.service}</span>
                <h3 className="text-gray-900 font-bold text-base mt-1 mb-2">{p.title}</h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">{p.description}</p>
                {p.client_name && <p className="text-gray-500 text-xs mb-3">Client: {p.client_name} · {p.year}</p>}
                <div className="flex gap-2 pt-3 border-t border-gray-100">
                  <button onClick={() => onEdit(p)} className="flex-1 flex items-center justify-center gap-1 text-blue-600 hover:bg-blue-50 py-2 rounded-lg text-sm font-medium">
                    <FaEdit className="text-xs" /> Edit
                  </button>
                  <button onClick={() => handleDelete(p.id)} className="flex-1 flex items-center justify-center gap-1 text-red-600 hover:bg-red-50 py-2 rounded-lg text-sm font-medium">
                    <FaTrash className="text-xs" /> Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ============================================
// TESTIMONIALS SECTION
// ============================================
const TestimonialsSection = ({ testimonials, showForm, editItem, onAdd, onEdit, onCloseForm, onSuccess, onRefresh }) => {
  const handleDelete = async (id) => {
    if (!window.confirm('Delete this testimonial?')) return;
    try {
      await testimonialAPI.delete(id);
      onRefresh();
    } catch (err) {
      alert('Failed to delete');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">Testimonials</h1>
          <p className="text-gray-600 text-sm">{testimonials.length} client testimonials</p>
        </div>
        {!showForm && (
          <button
            onClick={onAdd}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg shadow-sm transition text-sm"
          >
            <FaPlus className="text-xs" /> Add Testimonial
          </button>
        )}
      </div>

      {showForm && (
        <TestimonialForm item={editItem} onClose={onCloseForm} onSuccess={onSuccess} />
      )}

      {testimonials.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-xl p-16 text-center">
          <FaUsers className="text-gray-300 text-5xl mx-auto mb-3" />
          <p className="text-gray-500">No testimonials yet</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map(t => (
            <div key={t.id} className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
              <div className="flex gap-1 mb-3">
                {[...Array(t.rating)].map((_, i) => (
                  <FaStar key={i} className="text-yellow-400 text-sm" />
                ))}
              </div>
              <p className="text-gray-700 text-sm italic mb-4 line-clamp-3">"{t.description}"</p>
              <div className="flex items-center gap-3 pt-3 border-t border-gray-100">
                {t.image_url ? (
                  <img src={t.image_url} alt={t.name} className="w-11 h-11 rounded-full object-cover" />
                ) : (
                  <div className="w-11 h-11 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-bold">
                    {t.name.charAt(0)}
                  </div>
                )}
                <div className="flex-1">
                  <h4 className="text-gray-900 font-semibold text-sm">{t.name}</h4>
                  <p className="text-gray-500 text-xs">{t.role}</p>
                </div>
              </div>
              <div className="flex gap-2 mt-4 pt-3 border-t border-gray-100">
                <button onClick={() => onEdit(t)} className="flex-1 flex items-center justify-center gap-1 text-blue-600 hover:bg-blue-50 py-2 rounded-lg text-sm font-medium">
                  <FaEdit className="text-xs" /> Edit
                </button>
                <button onClick={() => handleDelete(t.id)} className="flex-1 flex items-center justify-center gap-1 text-red-600 hover:bg-red-50 py-2 rounded-lg text-sm font-medium">
                  <FaTrash className="text-xs" /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ============================================
// INQUIRY FORM (INLINE)
// ============================================
const InquiryForm = ({ item, onClose, onSuccess }) => {
  const [form, setForm] = useState({
    name: item?.name || '',
    email: item?.email || '',
    phone: item?.phone || '',
    service: item?.service || 'ACP Elevation',
    message: item?.message || '',
    status: item?.status || 'new',
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (item) {
        await inquiryAPI.update(item.id, form);
      } else {
        await inquiryAPI.create(form);
      }
      onSuccess();
    } catch (err) {
      alert('Failed to save: ' + (err.response?.data?.detail || err.message));
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
      <div className="bg-gray-50 border-b border-gray-200 p-4 flex items-center justify-between">
        <h2 className="text-gray-900 text-lg font-bold flex items-center gap-2">
          {item ? <><FaEdit className="text-blue-600" /> Edit Inquiry</> : <><FaPlus className="text-blue-600" /> Add New Inquiry</>}
        </h2>
        <button type="button" onClick={onClose} className="text-gray-500 hover:text-gray-700 p-2 hover:bg-gray-100 rounded-lg flex items-center gap-2 text-sm">
          <FaChevronUp /> Close
        </button>
      </div>
      
      <div className="p-6 space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <FormField label="Name" value={form.name} onChange={(v) => setForm({...form, name: v})} required />
          <FormField label="Email" type="email" value={form.email} onChange={(v) => setForm({...form, email: v})} required />
        </div>
        
        <div className="grid md:grid-cols-2 gap-4">
          <FormField label="Phone" value={form.phone} onChange={(v) => setForm({...form, phone: v})} />
          <div>
            <label className="text-gray-700 text-sm font-semibold mb-1.5 block">Service</label>
            <select value={form.service} onChange={(e) => setForm({...form, service: e.target.value})}
              className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:border-blue-500 focus:outline-none">
              {SERVICES.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label className="text-gray-700 text-sm font-semibold mb-1.5 block">Message</label>
          <textarea value={form.message} onChange={(e) => setForm({...form, message: e.target.value})} required rows="4"
            className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:border-blue-500 focus:outline-none resize-none" />
        </div>

        {item && (
          <div>
            <label className="text-gray-700 text-sm font-semibold mb-1.5 block">Status</label>
            <select value={form.status} onChange={(e) => setForm({...form, status: e.target.value})}
              className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:border-blue-500 focus:outline-none">
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="closed">Closed</option>
            </select>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-gray-200 bg-gray-50 flex gap-3 justify-end">
        <button type="button" onClick={onClose} className="px-5 py-2 text-gray-700 hover:bg-gray-200 rounded-lg font-medium text-sm">
          Cancel
        </button>
        <button type="submit" disabled={submitting} className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold text-sm disabled:opacity-60">
          {submitting ? 'Saving...' : (item ? 'Update' : 'Create')}
        </button>
      </div>
    </form>
  );
};

// ============================================
// PROJECT FORM (INLINE)
// ============================================
const ProjectForm = ({ item, onClose, onSuccess }) => {
  const [form, setForm] = useState({
    title: item?.title || '',
    service: item?.service || 'acp-elevation',
    description: item?.description || '',
    client_name: item?.client_name || '',
    year: item?.year || '2024',
    is_featured: item?.is_featured || false,
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(item?.image_url || null);
  const [submitting, setSubmitting] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    
    const formData = new FormData();
    formData.append('title', form.title);
    formData.append('service', form.service);
    formData.append('description', form.description);
    formData.append('client_name', form.client_name);
    formData.append('year', form.year);
    formData.append('is_featured', form.is_featured);
    if (imageFile) formData.append('image', imageFile);

    try {
      if (item) {
        await projectAPI.update(item.id, formData);
      } else {
        await projectAPI.create(formData);
      }
      onSuccess();
    } catch (err) {
      alert('Failed to save: ' + (err.response?.data?.detail || JSON.stringify(err.response?.data) || err.message));
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
      <div className="bg-gray-50 border-b border-gray-200 p-4 flex items-center justify-between">
        <h2 className="text-gray-900 text-lg font-bold flex items-center gap-2">
          {item ? <><FaEdit className="text-blue-600" /> Edit Project</> : <><FaPlus className="text-blue-600" /> Add New Project</>}
        </h2>
        <button type="button" onClick={onClose} className="text-gray-500 hover:text-gray-700 p-2 hover:bg-gray-100 rounded-lg flex items-center gap-2 text-sm">
          <FaChevronUp /> Close
        </button>
      </div>
      
      <div className="p-6 space-y-4">
        
        {/* Image Upload */}
        <div>
          <label className="text-gray-700 text-sm font-semibold mb-1.5 block">Project Image</label>
          {imagePreview ? (
            <div className="relative inline-block">
              <img src={imagePreview} alt="Preview" className="w-full max-w-md h-44 object-cover rounded-lg border border-gray-200" />
              <button type="button" onClick={() => { setImageFile(null); setImagePreview(null); }}
                className="absolute top-2 right-2 w-7 h-7 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 text-sm">
                ×
              </button>
            </div>
          ) : (
            <label className="flex flex-col items-center justify-center w-full max-w-md h-44 bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 hover:bg-blue-50">
              <FaImage className="text-gray-400 text-3xl mb-2" />
              <p className="text-gray-600 text-sm">Click to upload image</p>
              <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
            </label>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <FormField label="Project Title" value={form.title} onChange={(v) => setForm({...form, title: v})} required />
          <div>
            <label className="text-gray-700 text-sm font-semibold mb-1.5 block">Service</label>
            <select value={form.service} onChange={(e) => setForm({...form, service: e.target.value})}
              className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:border-blue-500 focus:outline-none">
              {SERVICES.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label className="text-gray-700 text-sm font-semibold mb-1.5 block">Description</label>
          <textarea value={form.description} onChange={(e) => setForm({...form, description: e.target.value})} required rows="4"
            className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:border-blue-500 focus:outline-none resize-none" />
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <FormField label="Client Name" value={form.client_name} onChange={(v) => setForm({...form, client_name: v})} />
          <FormField label="Year" value={form.year} onChange={(v) => setForm({...form, year: v})} />
        </div>

        <label className="flex items-center gap-2 text-gray-700 cursor-pointer">
          <input type="checkbox" checked={form.is_featured} onChange={(e) => setForm({...form, is_featured: e.target.checked})}
            className="accent-blue-600 w-4 h-4" />
          <span className="text-sm">Mark as Featured Project</span>
        </label>
      </div>

      <div className="p-4 border-t border-gray-200 bg-gray-50 flex gap-3 justify-end">
        <button type="button" onClick={onClose} className="px-5 py-2 text-gray-700 hover:bg-gray-200 rounded-lg font-medium text-sm">
          Cancel
        </button>
        <button type="submit" disabled={submitting} className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold text-sm disabled:opacity-60">
          {submitting ? 'Saving...' : (item ? 'Update Project' : 'Create Project')}
        </button>
      </div>
    </form>
  );
};

// ============================================
// TESTIMONIAL FORM (INLINE)
// ============================================
const TestimonialForm = ({ item, onClose, onSuccess }) => {
  const [form, setForm] = useState({
    name: item?.name || '',
    role: item?.role || '',
    description: item?.description || '',
    rating: item?.rating || 5,
    is_active: item?.is_active !== undefined ? item.is_active : true,
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(item?.image_url || null);
  const [submitting, setSubmitting] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    
    const formData = new FormData();
    formData.append('name', form.name);
    formData.append('role', form.role);
    formData.append('description', form.description);
    formData.append('rating', form.rating);
    formData.append('is_active', form.is_active);
    if (imageFile) formData.append('image', imageFile);

    try {
      if (item) {
        await testimonialAPI.update(item.id, formData);
      } else {
        await testimonialAPI.create(formData);
      }
      onSuccess();
    } catch (err) {
      alert('Failed to save: ' + (err.response?.data?.detail || JSON.stringify(err.response?.data) || err.message));
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
      <div className="bg-gray-50 border-b border-gray-200 p-4 flex items-center justify-between">
        <h2 className="text-gray-900 text-lg font-bold flex items-center gap-2">
          {item ? <><FaEdit className="text-blue-600" /> Edit Testimonial</> : <><FaPlus className="text-blue-600" /> Add New Testimonial</>}
        </h2>
        <button type="button" onClick={onClose} className="text-gray-500 hover:text-gray-700 p-2 hover:bg-gray-100 rounded-lg flex items-center gap-2 text-sm">
          <FaChevronUp /> Close
        </button>
      </div>
      
      <div className="p-6 space-y-4">
        
        {/* Image Upload */}
        <div>
          <label className="text-gray-700 text-sm font-semibold mb-1.5 block">Client Photo</label>
          <div className="flex items-center gap-4">
            {imagePreview ? (
              <div className="relative">
                <img src={imagePreview} alt="Preview" className="w-20 h-20 rounded-full object-cover border-2 border-gray-200" />
                <button type="button" onClick={() => { setImageFile(null); setImagePreview(null); }}
                  className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center text-xs">
                  ×
                </button>
              </div>
            ) : (
              <div className="w-20 h-20 bg-gray-50 border-2 border-dashed border-gray-300 rounded-full flex items-center justify-center">
                <FaImage className="text-gray-400 text-xl" />
              </div>
            )}
            <label className="bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-700 font-semibold px-4 py-2 rounded-lg cursor-pointer text-sm">
              Choose Photo
              <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
            </label>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <FormField label="Client Name" value={form.name} onChange={(v) => setForm({...form, name: v})} required />
          <FormField label="Role / Company" value={form.role} onChange={(v) => setForm({...form, role: v})} 
            placeholder="e.g., MD, SKYLINE REALTY" required />
        </div>

        <div>
          <label className="text-gray-700 text-sm font-semibold mb-1.5 block">Testimonial Text</label>
          <textarea value={form.description} onChange={(e) => setForm({...form, description: e.target.value})} required rows="4"
            className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:border-blue-500 focus:outline-none resize-none" />
        </div>

        <div className="grid md:grid-cols-2 gap-4 items-end">
          <div>
            <label className="text-gray-700 text-sm font-semibold mb-1.5 block">Rating</label>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map(num => (
                <button key={num} type="button" onClick={() => setForm({...form, rating: num})} className="text-2xl">
                  <FaStar className={num <= form.rating ? 'text-yellow-400' : 'text-gray-300'} />
                </button>
              ))}
            </div>
          </div>

          <label className="flex items-center gap-2 text-gray-700 cursor-pointer">
            <input type="checkbox" checked={form.is_active} onChange={(e) => setForm({...form, is_active: e.target.checked})}
              className="accent-blue-600 w-4 h-4" />
            <span className="text-sm">Show on website</span>
          </label>
        </div>
      </div>

      <div className="p-4 border-t border-gray-200 bg-gray-50 flex gap-3 justify-end">
        <button type="button" onClick={onClose} className="px-5 py-2 text-gray-700 hover:bg-gray-200 rounded-lg font-medium text-sm">
          Cancel
        </button>
        <button type="submit" disabled={submitting} className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold text-sm disabled:opacity-60">
          {submitting ? 'Saving...' : (item ? 'Update Testimonial' : 'Create Testimonial')}
        </button>
      </div>
    </form>
  );
};

// ============================================
// REUSABLE FORM FIELD
// ============================================
const FormField = ({ label, value, onChange, type = 'text', required = false, placeholder = '' }) => (
  <div>
    <label className="text-gray-700 text-sm font-semibold mb-1.5 block">{label}</label>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      required={required}
      placeholder={placeholder}
      className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:outline-none transition-colors"
    />
  </div>
);

export default AdminPanel;