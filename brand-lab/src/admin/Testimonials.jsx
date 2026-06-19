// src/admin/Testimonials.jsx

import { useState } from 'react';
import {
  FaUsers, FaPlus, FaEdit, FaTrash, FaStar,
  FaChevronUp, FaImage
} from 'react-icons/fa';
import { useAdmin } from './AdminLayout';
import { testimonialAPI } from '../services/api';

const Testimonials = () => {
  const { testimonials, refreshData } = useAdmin();
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);

  const handleAdd = () => { setEditItem(null); setShowForm(true); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const handleEdit = (item) => { setEditItem(item); setShowForm(true); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const closeForm = () => { setShowForm(false); setEditItem(null); };
  const handleFormSuccess = () => { closeForm(); refreshData(); };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this testimonial?')) return;
    try { await testimonialAPI.delete(id); refreshData(); }
    catch { alert('Failed to delete'); }
  };

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">Testimonials</h1>
          <p className="text-gray-500 text-sm">{testimonials.length} total • {testimonials.filter(t => t.is_active).length} active</p>
        </div>
        {!showForm && (
          <button onClick={handleAdd} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2.5 rounded-lg shadow-sm text-sm">
            <FaPlus className="text-xs" /> Add Testimonial
          </button>
        )}
      </div>

      {/* Form */}
      {showForm && <TestimonialForm item={editItem} onClose={closeForm} onSuccess={handleFormSuccess} />}

      {/* Grid */}
      {testimonials.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-xl p-16 text-center">
          <FaUsers className="text-gray-300 text-5xl mx-auto mb-3" />
          <p className="text-gray-500 font-medium">No testimonials yet</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t) => (
            <div key={t.id} className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-lg transition-all relative group">

              {/* Active Badge */}
              <div className="absolute top-4 right-4">
                <span className={`text-[10px] font-bold px-2 py-1 rounded-full
                  ${t.is_active ? 'bg-green-50 text-green-600 border border-green-200' : 'bg-gray-50 text-gray-400 border border-gray-200'}`}>
                  {t.is_active ? 'Active' : 'Hidden'}
                </span>
              </div>

              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className={`text-sm ${i < t.rating ? 'text-yellow-400' : 'text-gray-200'}`} />
                ))}
              </div>

              {/* Text */}
              <p className="text-gray-600 text-sm italic mb-5 line-clamp-4 leading-relaxed">"{t.description}"</p>

              {/* Client */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                {t.image_url ? (
                  <img src={t.image_url} alt={t.name} className="w-12 h-12 rounded-full object-cover border-2 border-gray-100" />
                ) : (
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                    {t.name.charAt(0).toUpperCase()}
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <h4 className="text-gray-900 font-semibold text-sm truncate">{t.name}</h4>
                  <p className="text-gray-500 text-xs truncate">{t.role}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 mt-4 pt-3 border-t border-gray-100">
                <button onClick={() => handleEdit(t)} className="flex-1 flex items-center justify-center gap-1.5 text-blue-600 hover:bg-blue-50 py-2 rounded-lg text-sm font-medium">
                  <FaEdit className="text-xs" /> Edit
                </button>
                <button onClick={() => handleDelete(t.id)} className="flex-1 flex items-center justify-center gap-1.5 text-red-600 hover:bg-red-50 py-2 rounded-lg text-sm font-medium">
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

// ===== TESTIMONIAL FORM (same file) =====
const TestimonialForm = ({ item, onClose, onSuccess }) => {
  const [form, setForm] = useState({
    name: item?.name || '', role: item?.role || '',
    description: item?.description || '', rating: item?.rating || 5,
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
    Object.keys(form).forEach(k => fd.append(k, form[k]));
    if (imageFile) fd.append('image', imageFile);

    try {
      item ? await testimonialAPI.update(item.id, fd) : await testimonialAPI.create(fd);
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
          {item ? <><FaEdit className="text-blue-600" /> Edit Testimonial</> : <><FaPlus className="text-blue-600" /> Add New Testimonial</>}
        </h2>
        <button type="button" onClick={onClose} className="text-gray-500 hover:text-gray-700 p-2 hover:bg-gray-100 rounded-lg flex items-center gap-2 text-sm">
          <FaChevronUp /> Close
        </button>
      </div>

      <div className="p-6 space-y-5">

        {/* Photo */}
        <div>
          <label className="text-gray-700 text-sm font-semibold mb-2 block">Client Photo</label>
          <div className="flex items-center gap-5">
            {imagePreview ? (
              <div className="relative">
                <img src={imagePreview} alt="Preview" className="w-24 h-24 rounded-full object-cover border-4 border-gray-100" />
                <button type="button" onClick={() => { setImageFile(null); setImagePreview(null); }}
                  className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs hover:bg-red-600 font-bold">×</button>
              </div>
            ) : (
              <div className="w-24 h-24 bg-gray-50 border-2 border-dashed border-gray-300 rounded-full flex items-center justify-center">
                <FaImage className="text-gray-400 text-2xl" />
              </div>
            )}
            <label className="bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-700 font-semibold px-4 py-2 rounded-lg cursor-pointer text-sm">
              Choose Photo
              <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
            </label>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="text-gray-700 text-sm font-semibold mb-1.5 block">Client Name *</label>
            <input type="text" value={form.name} onChange={(e) => update('name', e.target.value)} required
              className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:border-blue-500 focus:outline-none" />
          </div>
          <div>
            <label className="text-gray-700 text-sm font-semibold mb-1.5 block">Role / Company *</label>
            <input type="text" value={form.role} onChange={(e) => update('role', e.target.value)} required
              placeholder="e.g., MD, Skyline Realty"
              className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:border-blue-500 focus:outline-none" />
          </div>
        </div>

        <div>
          <label className="text-gray-700 text-sm font-semibold mb-1.5 block">Testimonial Text *</label>
          <textarea value={form.description} onChange={(e) => update('description', e.target.value)} required rows="4"
            className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:border-blue-500 focus:outline-none resize-none" />
        </div>

        <div className="grid md:grid-cols-2 gap-6 items-end">
          <div>
            <label className="text-gray-700 text-sm font-semibold mb-2 block">Rating</label>
            <div className="flex gap-1.5">
              {[1, 2, 3, 4, 5].map(num => (
                <button key={num} type="button" onClick={() => update('rating', num)} className="text-2xl hover:scale-110 transition-transform">
                  <FaStar className={num <= form.rating ? 'text-yellow-400' : 'text-gray-200'} />
                </button>
              ))}
              <span className="text-gray-500 text-sm ml-2 self-center">{form.rating}/5</span>
            </div>
          </div>
          <label className="flex items-center gap-3 text-gray-700 cursor-pointer p-3 bg-gray-50 rounded-lg border border-gray-200 hover:bg-green-50 hover:border-green-200">
            <input type="checkbox" checked={form.is_active} onChange={(e) => update('is_active', e.target.checked)} className="accent-green-600 w-4 h-4" />
            <span className="text-sm font-medium">Show on website</span>
          </label>
        </div>
      </div>

      <div className="p-4 border-t border-gray-200 bg-gray-50 flex gap-3 justify-end">
        <button type="button" onClick={onClose} className="px-5 py-2 text-gray-700 hover:bg-gray-200 rounded-lg font-medium text-sm">Cancel</button>
        <button type="submit" disabled={submitting} className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold text-sm disabled:opacity-60">
          {submitting ? 'Saving...' : (item ? 'Update Testimonial' : 'Create Testimonial')}
        </button>
      </div>
    </form>
  );
};

export default Testimonials;