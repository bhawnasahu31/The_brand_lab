// src/admin/Inquiries.jsx

import { useState } from 'react';
import {
  FaInbox, FaPlus, FaEdit, FaTrash, FaFilter,
  FaChevronUp
} from 'react-icons/fa';
import { useAdmin } from './AdminLayout';
import { inquiryAPI } from '../services/api';

const SERVICES = [
  'ACP Elevation', 'Outdoor Advertising', 'Transit Media',
  'Signage Work', 'Printing Solutions', 'Newspaper Advertising',
  'Radio Ads', 'Electronic Media', 'Airport Branding',
  'Mall Branding', 'Event Management', 'Digital Marketing',
  'Other Customize Work',
];

const STATUS_COLORS = {
  new: 'bg-blue-50 text-blue-700 border-blue-200',
  contacted: 'bg-yellow-50 text-yellow-700 border-yellow-200',
  closed: 'bg-green-50 text-green-700 border-green-200',
};

const Inquiries = () => {
  const { inquiries, refreshData } = useAdmin();
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = inquiries.filter((inq) => {
    const matchStatus = filterStatus === 'all' || inq.status === filterStatus;
    const matchSearch = inq.name.toLowerCase().includes(search.toLowerCase()) ||
      inq.email.toLowerCase().includes(search.toLowerCase()) ||
      inq.service.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const handleAdd = () => {
    setEditItem(null);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEdit = (item) => {
    setEditItem(item);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this inquiry?')) return;
    try { await inquiryAPI.delete(id); refreshData(); }
    catch { alert('Failed to delete'); }
  };

  const handleStatusChange = async (id, status) => {
    try { await inquiryAPI.update(id, { status }); refreshData(); }
    catch { alert('Failed to update'); }
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setEditItem(null);
    refreshData();
  };

  const closeForm = () => {
    setShowForm(false);
    setEditItem(null);
  };

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">Inquiries</h1>
          <p className="text-gray-500 text-sm">
            {inquiries.length} total • {inquiries.filter(i => i.status === 'new').length} new
          </p>
        </div>
        {!showForm && (
          <button onClick={handleAdd} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2.5 rounded-lg shadow-sm text-sm">
            <FaPlus className="text-xs" /> Add Inquiry
          </button>
        )}
      </div>

      {/* ===== INLINE FORM ===== */}
      {showForm && (
        <InquiryForm item={editItem} onClose={closeForm} onSuccess={handleFormSuccess} />
      )}

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          placeholder="Search by name, email, service..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 bg-white border border-gray-300 rounded-lg px-4 py-2 text-sm focus:border-blue-500 focus:outline-none"
        />
        <div className="flex items-center gap-2">
          <FaFilter className="text-gray-400 text-sm" />
          {['all', 'new', 'contacted', 'closed'].map((s) => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all
                ${filterStatus === s ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <FaInbox className="text-gray-300 text-5xl mx-auto mb-3" />
            <p className="text-gray-500 font-medium">No inquiries found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr className="text-gray-500 text-xs uppercase tracking-wider">
                  <th className="text-left py-3 px-4 font-semibold">Client</th>
                  <th className="text-left py-3 px-4 font-semibold">Contact</th>
                  <th className="text-left py-3 px-4 font-semibold hidden lg:table-cell">Service</th>
                  <th className="text-left py-3 px-4 font-semibold hidden md:table-cell">Message</th>
                  <th className="text-left py-3 px-4 font-semibold">Status</th>
                  <th className="text-right py-3 px-4 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map((inq) => (
                  <tr key={inq.id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                          {inq.name.charAt(0).toUpperCase()}
                        </div>
                        <span className="text-gray-900 font-medium text-sm">{inq.name}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="text-gray-700 text-sm">{inq.email}</p>
                      <p className="text-gray-400 text-xs">{inq.phone || 'N/A'}</p>
                    </td>
                    <td className="py-3.5 px-4 hidden lg:table-cell">
                      <span className="text-gray-600 text-sm bg-gray-100 px-2 py-1 rounded-md">{inq.service}</span>
                    </td>
                    <td className="py-3.5 px-4 hidden md:table-cell">
                      <p className="text-gray-500 text-sm truncate max-w-[200px]">{inq.message}</p>
                    </td>
                    <td className="py-3.5 px-4">
                      <select
                        value={inq.status}
                        onChange={(e) => handleStatusChange(inq.id, e.target.value)}
                        className={`text-xs px-3 py-1.5 rounded-lg border cursor-pointer capitalize font-semibold focus:outline-none ${STATUS_COLORS[inq.status]}`}
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="closed">Closed</option>
                      </select>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => handleEdit(inq)} className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg">
                          <FaEdit className="text-sm" />
                        </button>
                        <button onClick={() => handleDelete(inq.id)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg">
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

      {filtered.length > 0 && (
        <p className="text-gray-400 text-sm text-center">Showing {filtered.length} of {inquiries.length} inquiries</p>
      )}
    </div>
  );
};

// ===== INQUIRY FORM (same file) =====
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

  const update = (field, value) => setForm(prev => ({ ...prev, [field]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      item ? await inquiryAPI.update(item.id, form) : await inquiryAPI.create(form);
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
          <div>
            <label className="text-gray-700 text-sm font-semibold mb-1.5 block">Name *</label>
            <input type="text" value={form.name} onChange={(e) => update('name', e.target.value)} required
              className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:border-blue-500 focus:outline-none" />
          </div>
          <div>
            <label className="text-gray-700 text-sm font-semibold mb-1.5 block">Email *</label>
            <input type="email" value={form.email} onChange={(e) => update('email', e.target.value)} required
              className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:border-blue-500 focus:outline-none" />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="text-gray-700 text-sm font-semibold mb-1.5 block">Phone</label>
            <input type="text" value={form.phone} onChange={(e) => update('phone', e.target.value)}
              className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:border-blue-500 focus:outline-none" />
          </div>
          <div>
            <label className="text-gray-700 text-sm font-semibold mb-1.5 block">Service</label>
            <select value={form.service} onChange={(e) => update('service', e.target.value)}
              className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:border-blue-500 focus:outline-none">
              {SERVICES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label className="text-gray-700 text-sm font-semibold mb-1.5 block">Message *</label>
          <textarea value={form.message} onChange={(e) => update('message', e.target.value)} required rows="4"
            className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:border-blue-500 focus:outline-none resize-none" />
        </div>

        {item && (
          <div>
            <label className="text-gray-700 text-sm font-semibold mb-1.5 block">Status</label>
            <select value={form.status} onChange={(e) => update('status', e.target.value)}
              className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:border-blue-500 focus:outline-none">
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="closed">Closed</option>
            </select>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-gray-200 bg-gray-50 flex gap-3 justify-end">
        <button type="button" onClick={onClose} className="px-5 py-2 text-gray-700 hover:bg-gray-200 rounded-lg font-medium text-sm">Cancel</button>
        <button type="submit" disabled={submitting} className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold text-sm disabled:opacity-60">
          {submitting ? 'Saving...' : (item ? 'Update' : 'Create')}
        </button>
      </div>
    </form>
  );
};

export default Inquiries;