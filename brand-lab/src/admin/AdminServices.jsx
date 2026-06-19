import { useState } from 'react';
import {
  FaCogs, FaPlus, FaEdit, FaTrash, FaImage,
  FaChevronUp, FaEye, FaEyeSlash
} from 'react-icons/fa';
import { useAdmin } from './AdminLayout';
import { serviceAPI } from '../services/api';

const AdminServices = () => {
  const { services, refreshData } = useAdmin();
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);

  const handleAdd = () => { setEditItem(null); setShowForm(true); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const handleEdit = (item) => { setEditItem(item); setShowForm(true); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const closeForm = () => { setShowForm(false); setEditItem(null); };
  const handleFormSuccess = () => { closeForm(); refreshData(); };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this service?')) return;
    try { await serviceAPI.delete(id); refreshData(); }
    catch { alert('Failed to delete'); }
  };

  const handleToggleActive = async (item) => {
    const fd = new FormData();
    fd.append('is_active', !item.is_active);
    try { await serviceAPI.update(item.id, fd); refreshData(); }
    catch { alert('Failed to update'); }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">Services</h1>
          <p className="text-gray-500 text-sm">{services.length} total • {services.filter(s => s.is_active).length} active</p>
        </div>
        {!showForm && (
          <button onClick={handleAdd} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2.5 rounded-lg shadow-sm text-sm">
            <FaPlus className="text-xs" /> Add Service
          </button>
        )}
      </div>

      {showForm && <ServiceForm item={editItem} onClose={closeForm} onSuccess={handleFormSuccess} />}

      {services.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-xl p-16 text-center">
          <FaCogs className="text-gray-300 text-5xl mx-auto mb-3" />
          <p className="text-gray-500 font-medium">No services added yet</p>
        </div>
      ) : (
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr className="text-gray-500 text-xs uppercase tracking-wider">
                  <th className="text-left py-3 px-4 font-semibold">#</th>
                  <th className="text-left py-3 px-4 font-semibold">Service</th>
                  <th className="text-left py-3 px-4 font-semibold hidden md:table-cell">Description</th>
                  <th className="text-left py-3 px-4 font-semibold hidden lg:table-cell">Image</th>
                  <th className="text-left py-3 px-4 font-semibold">Status</th>
                  <th className="text-right py-3 px-4 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {services.map((service, index) => (
                  <tr key={service.id} className={`hover:bg-gray-50 ${!service.is_active ? 'opacity-50' : ''}`}>
                    <td className="py-3.5 px-4 text-gray-400 text-sm">{index + 1}</td>
                    <td className="py-3.5 px-4">
                      <span className="text-gray-900 font-semibold text-sm">{service.title}</span>
                    </td>
                    <td className="py-3.5 px-4 hidden md:table-cell">
                      <p className="text-gray-500 text-sm truncate max-w-[250px]">{service.description || '—'}</p>
                    </td>
                    <td className="py-3.5 px-4 hidden lg:table-cell">
                      {service.image_url ? (
                        <img src={service.image_url} alt="" className="w-12 h-12 rounded-lg object-cover border border-gray-200" />
                      ) : (
                        <span className="text-gray-400 text-xs">No image</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      <button onClick={() => handleToggleActive(service)}
                        className={`flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border
                          ${service.is_active ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-600 border-red-200'}`}>
                        {service.is_active ? <><FaEye className="text-[10px]" /> Active</> : <><FaEyeSlash className="text-[10px]" /> Hidden</>}
                      </button>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => handleEdit(service)} className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg">
                          <FaEdit className="text-sm" />
                        </button>
                        <button onClick={() => handleDelete(service.id)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg">
                          <FaTrash className="text-sm" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

// ===== FORM WITH IMAGE =====
const ServiceForm = ({ item, onClose, onSuccess }) => {
  const [form, setForm] = useState({
    title: item?.title || '',
    description: item?.description || '',
    is_active: item?.is_active !== undefined ? item.is_active : true,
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
    fd.append('title', form.title);
    fd.append('description', form.description);
    fd.append('is_active', form.is_active);
    if (imageFile) fd.append('image', imageFile);

    try {
      item ? await serviceAPI.update(item.id, fd) : await serviceAPI.create(fd);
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
          {item ? <><FaEdit className="text-blue-600" /> Edit Service</> : <><FaPlus className="text-blue-600" /> Add New Service</>}
        </h2>
        <button type="button" onClick={onClose} className="text-gray-500 hover:text-gray-700 p-2 hover:bg-gray-100 rounded-lg flex items-center gap-2 text-sm">
          <FaChevronUp /> Close
        </button>
      </div>

      <div className="p-6 space-y-4">
        <div>
          <label className="text-gray-700 text-sm font-semibold mb-1.5 block">Service Name *</label>
          <input type="text" value={form.title} onChange={(e) => update('title', e.target.value)} required
            placeholder="e.g., LED Branding, Cinema Ads..."
            className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:border-blue-500 focus:outline-none" />
        </div>

        <div>
          <label className="text-gray-700 text-sm font-semibold mb-1.5 block">Description</label>
          <textarea value={form.description} onChange={(e) => update('description', e.target.value)} rows="3"
            placeholder="Short description (optional)..."
            className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:border-blue-500 focus:outline-none resize-none" />
        </div>

        {/* Image - shown only on detail page */}
        <div>
          <label className="text-gray-700 text-sm font-semibold mb-1.5 block">
            Service Image <span className="text-gray-400 font-normal">(shows on detail page only)</span>
          </label>
          {imagePreview ? (
            <div className="relative inline-block">
              <img src={imagePreview} alt="Preview" className="w-full max-w-md h-44 object-cover rounded-lg border border-gray-200" />
              <button type="button" onClick={() => { setImageFile(null); setImagePreview(null); }}
                className="absolute top-2 right-2 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 text-sm font-bold">×</button>
            </div>
          ) : (
            <label className="flex flex-col items-center justify-center w-full max-w-md h-44 bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 hover:bg-blue-50">
              <FaImage className="text-gray-400 text-3xl mb-2" />
              <p className="text-gray-600 text-sm">Click to upload</p>
              <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
            </label>
          )}
        </div>

        <label className="flex items-center gap-3 text-gray-700 cursor-pointer p-3 bg-gray-50 rounded-lg border border-gray-200 hover:bg-green-50">
          <input type="checkbox" checked={form.is_active} onChange={(e) => update('is_active', e.target.checked)} className="accent-green-600 w-4 h-4" />
          <span className="text-sm font-medium">Show on website</span>
        </label>
      </div>

      <div className="p-4 border-t border-gray-200 bg-gray-50 flex gap-3 justify-end">
        <button type="button" onClick={onClose} className="px-5 py-2 text-gray-700 hover:bg-gray-200 rounded-lg font-medium text-sm">Cancel</button>
        <button type="submit" disabled={submitting} className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold text-sm disabled:opacity-60">
          {submitting ? 'Saving...' : (item ? 'Update' : 'Create')}
        </button>
      </div>
    </form>
  );
};

export default AdminServices;