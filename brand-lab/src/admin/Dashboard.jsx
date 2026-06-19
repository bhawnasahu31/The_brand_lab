// src/admin/Dashboard.jsx

import { FaInbox, FaProjectDiagram, FaUsers, FaChartLine, FaArrowUp, FaClock, FaCheckCircle } from 'react-icons/fa';
import { useAdmin } from './AdminLayout';

const Dashboard = () => {
  const { stats, adminUser, inquiries } = useAdmin();

  const cards = [
    { label: 'Total Inquiries', value: stats.total_inquiries, icon: <FaInbox />, bg: 'bg-blue-100', text: 'text-blue-600' },
    { label: 'Total Projects', value: stats.total_projects, icon: <FaProjectDiagram />, bg: 'bg-green-100', text: 'text-green-600' },
    { label: 'Testimonials', value: stats.total_testimonials, icon: <FaUsers />, bg: 'bg-purple-100', text: 'text-purple-600' },
    { label: 'New Inquiries', value: stats.new_inquiries || 0, icon: <FaChartLine />, bg: 'bg-orange-100', text: 'text-orange-600' },
  ];

  const recentInquiries = inquiries.slice(0, 5);

  const statusStyle = {
    new: 'bg-blue-50 text-blue-700 border-blue-200',
    contacted: 'bg-yellow-50 text-yellow-700 border-yellow-200',
    closed: 'bg-green-50 text-green-700 border-green-200',
  };

  return (
    <div className="space-y-8">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">
            Welcome back, <span className="text-blue-600 capitalize">{adminUser}</span> 👋
          </h1>
          <p className="text-gray-500 text-sm">Here's what's happening with your business today</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <FaClock className="text-gray-400" />
          <span>{new Date().toLocaleDateString()}</span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {cards.map((card, i) => (
          <div key={i} className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-lg transition-all duration-300 group cursor-pointer">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-lg ${card.bg} ${card.text} group-hover:scale-110 transition-transform`}>
                {card.icon}
              </div>
              <span className="text-green-600 text-xs font-semibold bg-green-50 px-2.5 py-1 rounded-full flex items-center gap-1">
                <FaArrowUp className="text-[10px]" /> +12%
              </span>
            </div>
            <p className="text-gray-500 text-sm mb-1">{card.label}</p>
            <h3 className="text-gray-900 text-3xl font-bold">{card.value}</h3>
          </div>
        ))}
      </div>

      {/* Bottom Grid */}
      <div className="grid lg:grid-cols-3 gap-6">

        {/* Recent Inquiries */}
        <div className="lg:col-span-2 bg-white border border-gray-200 rounded-xl overflow-hidden">
          <div className="p-5 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-gray-900 font-bold text-lg">Recent Inquiries</h2>
            <span className="text-blue-600 text-sm font-semibold">View All</span>
          </div>
          {recentInquiries.length === 0 ? (
            <div className="p-10 text-center">
              <FaInbox className="text-gray-300 text-4xl mx-auto mb-3" />
              <p className="text-gray-500 text-sm">No recent inquiries</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {recentInquiries.map((inq) => (
                <div key={inq.id} className="p-4 hover:bg-gray-50 transition-colors flex items-center gap-4">
                  <div className="w-10 h-10 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                    {inq.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-900 font-semibold text-sm truncate">{inq.name}</p>
                    <p className="text-gray-500 text-xs truncate">{inq.service} • {inq.email}</p>
                  </div>
                  <span className={`text-xs px-2.5 py-1 rounded-full border font-semibold capitalize ${statusStyle[inq.status] || statusStyle.new}`}>
                    {inq.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Summary */}
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <h2 className="text-gray-900 font-bold text-lg mb-5">Quick Summary</h2>
          <div className="space-y-4">
            {[
              { icon: <FaCheckCircle className="text-green-500" />, label: 'Completed Projects', value: stats.total_projects },
              { icon: <FaInbox className="text-blue-500" />, label: 'New Inquiries', value: stats.new_inquiries || 0 },
              { icon: <FaUsers className="text-purple-500" />, label: 'Active Testimonials', value: stats.total_testimonials },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="text-lg">{item.icon}</div>
                <div className="flex-1">
                  <p className="text-gray-500 text-xs">{item.label}</p>
                  <p className="text-gray-900 font-bold text-lg">{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-5 border-t border-gray-200">
            <h3 className="text-gray-700 font-semibold text-sm mb-3">Top Services</h3>
            <div className="space-y-2">
              {['ACP Elevation', 'Digital Marketing', 'Signage Work'].map((s, i) => (
                <div key={i} className="flex items-center justify-between">
                  <span className="text-gray-600 text-sm">{s}</span>
                  <div className="w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full" style={{ width: `${80 - i * 20}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;