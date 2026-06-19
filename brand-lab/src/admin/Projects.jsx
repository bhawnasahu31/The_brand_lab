// src/admin/Projects.jsx

import { useState } from 'react';
import {
  FaProjectDiagram, FaPlus, FaEdit, FaTrash, FaStar,
  FaFilter, FaThLarge, FaList, FaChevronUp, FaImage
} from 'react-icons/fa';
import { useAdmin } from './AdminLayout';
import { projectAPI } from '../services/api';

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

const Projects = () => {
  const { projects, refreshData } = useAdmin();
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [filterService, setFilterService] = useState('all');
  const [viewMode, setViewMode] = useState('grid');

  const filtered = filterService === 'all' ? projects : projects.filter(p => p.service === filterService);

  const handleAdd = () => { setEditItem(null); setShowForm(true); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const handleEdit = (item) => { setEditItem(item); setShowForm(true); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const closeForm = () => { setShowForm(false); setEditItem(null); };
  const handleFormSuccess = () => { closeForm(); refreshData(); };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this project?')) return;
    try { await projectAPI.delete(id); refreshData(); }
    catch { alert('Failed to delete'); }
  };

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">Projects</h1>
          <p className="text-gray-500 text-sm">{projects.length} total • {projects.filter(p => p.is_featured).length} featured</p>
        </div>
        {!showForm && (
          <button onClick={handleAdd} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2.5 rounded-lg shadow-sm text-sm">
            <FaPlus className="text-xs" /> Add Project
          </button>
        )}
      </div>

      {/* Form */}
      {showForm && <ProjectForm item={editItem} onClose={closeForm} onSuccess={handleFormSuccess} />}

      {/* Filters + View Toggle */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          <FaFilter className="text-gray-400 text-sm" />
          <button onClick={() => setFilterService('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${filterService === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
            All
          </button>
          {SERVICES.slice(0, 5).map((s) => (
            <button key={s.id} onClick={() => setFilterService(s.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${filterService === s.id ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
              {s.name}
            </button>
          ))}
        </div>
        <div className="flex items-center bg-gray-100 rounded-lg p-1">
          <button onClick={() => setViewMode('grid')} className={`p-2 rounded-md ${viewMode === 'grid' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500'}`}>
            <FaThLarge className="text-sm" />
          </button>
          <button onClick={() => setViewMode('list')} className={`p-2 rounded-md ${viewMode === 'list' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500'}`}>
            <FaList className="text-sm" />
          </button>
        </div>
      </div>

      {/* Projects */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-xl p-16 text-center">
          <FaProjectDiagram className="text-gray-300 text-5xl mx-auto mb-3" />
          <p className="text-gray-500 font-medium">No projects found</p>
        </div>
      ) : (
        <div className={viewMode === 'grid' ? 'grid md:grid-cols-2 lg:grid-cols-3 gap-5' : 'space-y-4'}>
          {filtered.map((p) => viewMode === 'grid' ? (
            <div key={p.id} className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-all group">
              <div className="h-48 overflow-hidden bg-gray-100 relative">
                {p.image_url ? (
                  <img src={p.image_url} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center"><FaProjectDiagram className="text-gray-300 text-4xl" /></div>
                )}
                {p.is_featured && (
                  <span className="absolute top-3 left-3 bg-yellow-400 text-yellow-900 text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                    <FaStar className="text-[10px]" /> Featured
                  </span>
                )}
              </div>
              <div className="p-5">
                <span className="text-blue-600 text-[10px] font-bold tracking-widest uppercase">{p.service_display || p.service}</span>
                <h3 className="text-gray-900 font-bold text-base mt-1 mb-2 line-clamp-1">{p.title}</h3>
                <p className="text-gray-500 text-sm mb-3 line-clamp-2">{p.description}</p>
                {p.client_name && <p className="text-gray-400 text-xs mb-4">{p.client_name} · {p.year}</p>}
                <div className="flex gap-2 pt-3 border-t border-gray-100">
                  <button onClick={() => handleEdit(p)} className="flex-1 flex items-center justify-center gap-1.5 text-blue-600 hover:bg-blue-50 py-2 rounded-lg text-sm font-medium">
                    <FaEdit className="text-xs" /> Edit
                  </button>
                  <button onClick={() => handleDelete(p.id)} className="flex-1 flex items-center justify-center gap-1.5 text-red-600 hover:bg-red-50 py-2 rounded-lg text-sm font-medium">
                    <FaTrash className="text-xs" /> Delete
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div key={p.id} className="bg-white border border-gray-200 rounded-xl p-4 flex gap-4 items-center hover:shadow-md transition-all">
              <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                {p.image_url ? <img src={p.image_url} alt={p.title} className="w-full h-full object-cover" />
                  : <div className="w-full h-full flex items-center justify-center"><FaProjectDiagram className="text-gray-300 text-xl" /></div>}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-gray-900 font-bold text-sm truncate">{p.title}</h3>
                  {p.is_featured && <FaStar className="text-yellow-400 text-xs flex-shrink-0" />}
                </div>
                <p className="text-gray-500 text-xs truncate">{p.description}</p>
                <p className="text-blue-600 text-xs font-semibold mt-1">{p.service_display || p.service}</p>
              </div>
              <div className="flex items-center gap-1 flex-shrink-0">
                <button onClick={() => handleEdit(p)} className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"><FaEdit /></button>
                <button onClick={() => handleDelete(p.id)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg"><FaTrash /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ===== PROJECT FORM (same file) =====
const ProjectForm = ({ item, onClose, onSuccess }) => {
  const [form, setForm] = useState({
    title: item?.title || '', service: item?.service || 'acp-elevation',
    description: item?.description || '', client_name: item?.client_name || '',
    year: item?.year || '2024', is_featured: item?.is_featured || false,
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(item?.image_url || null);
  const [submitting, setSubmitting] = useState(false);

  const update = (field, value) => setForm(prev => ({ ...prev, [field]: value }));

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) { setImageFile(file); setImagePreview(URL.createObjectURL(file)); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const fd = new FormData();
    Object.keys(form).forEach(k => fd.append(k, form[k]));
    if (imageFile) fd.append('image', imageFile);

    try {
      item ? await projectAPI.update(item.id, fd) : await projectAPI.create(fd);
      onSuccess();
    } catch (err) {
      alert('Failed: ' + (err.response?.data?.detail || JSON.stringify(err.response?.data) || err.message));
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

      <div className="p-6 space-y-5">
        {/* Image */}
        <div>
          <label className="text-gray-700 text-sm font-semibold mb-2 block">Project Image</label>
          {imagePreview ? (
            <div className="relative inline-block">
              <img src={imagePreview} alt="Preview" className="w-full max-w-md h-48 object-cover rounded-lg border border-gray-200" />
              <button type="button" onClick={() => { setImageFile(null); setImagePreview(null); }}
                className="absolute top-2 right-2 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 text-sm font-bold">×</button>
            </div>
          ) : (
            <label className="flex flex-col items-center justify-center w-full max-w-md h-48 bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 hover:bg-blue-50">
              <FaImage className="text-gray-400 text-3xl mb-2" />
              <p className="text-gray-600 text-sm">Click to upload</p>
              <p className="text-gray-400 text-xs mt-1">PNG, JPG up to 5MB</p>
              <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
            </label>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="text-gray-700 text-sm font-semibold mb-1.5 block">Title *</label>
            <input type="text" value={form.title} onChange={(e) => update('title', e.target.value)} required
              className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:border-blue-500 focus:outline-none" />
          </div>
          <div>
            <label className="text-gray-700 text-sm font-semibold mb-1.5 block">Service</label>
            <select value={form.service} onChange={(e) => update('service', e.target.value)}
              className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:border-blue-500 focus:outline-none">
              {SERVICES.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label className="text-gray-700 text-sm font-semibold mb-1.5 block">Description *</label>
          <textarea value={form.description} onChange={(e) => update('description', e.target.value)} required rows="4"
            className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:border-blue-500 focus:outline-none resize-none" />
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="text-gray-700 text-sm font-semibold mb-1.5 block">Client Name</label>
            <input type="text" value={form.client_name} onChange={(e) => update('client_name', e.target.value)}
              className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:border-blue-500 focus:outline-none" />
          </div>
          <div>
            <label className="text-gray-700 text-sm font-semibold mb-1.5 block">Year</label>
            <input type="text" value={form.year} onChange={(e) => update('year', e.target.value)}
              className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:border-blue-500 focus:outline-none" />
          </div>
        </div>

        <label className="flex items-center gap-3 text-gray-700 cursor-pointer p-3 bg-gray-50 rounded-lg border border-gray-200 hover:bg-blue-50 hover:border-blue-200">
          <input type="checkbox" checked={form.is_featured} onChange={(e) => update('is_featured', e.target.checked)} className="accent-blue-600 w-4 h-4" />
          <span className="text-sm font-medium">Mark as Featured Project</span>
        </label>
      </div>

      <div className="p-4 border-t border-gray-200 bg-gray-50 flex gap-3 justify-end">
        <button type="button" onClick={onClose} className="px-5 py-2 text-gray-700 hover:bg-gray-200 rounded-lg font-medium text-sm">Cancel</button>
        <button type="submit" disabled={submitting} className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold text-sm disabled:opacity-60">
          {submitting ? 'Saving...' : (item ? 'Update Project' : 'Create Project')}
        </button>
      </div>
    </form>
  );
};

export default Projects;