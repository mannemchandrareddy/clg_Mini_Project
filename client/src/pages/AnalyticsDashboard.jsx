import { useState, useEffect } from 'react';
import { getDashboardStats, getScansPerHour, getTopPromotions, getActiveVolunteers } from '../services/analyticsService';
import StatsCard from '../components/StatsCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { HiUsers, HiEye, HiExclamation, HiCheckCircle, HiTrendingUp, HiUserGroup } from 'react-icons/hi';

const COLORS = ['#2d9d78', '#e63946', '#e5a100'];

const AnalyticsDashboard = () => {
  const [stats, setStats] = useState(null);
  const [scansPerHour, setScansPerHour] = useState([]);
  const [topPromotions, setTopPromotions] = useState([]);
  const [volunteers, setVolunteers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    try {
      const [statsRes, scansRes, promosRes, volRes] = await Promise.all([
        getDashboardStats(), getScansPerHour(), getTopPromotions(), getActiveVolunteers()
      ]);
      setStats(statsRes.data.data);
      setScansPerHour(scansRes.data.data);
      setTopPromotions(promosRes.data.data);
      setVolunteers(volRes.data.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const pieData = stats ? [
    { name: 'Safe', value: stats.safeChildren || 0 },
    { name: 'Lost', value: stats.lostChildren || 0 },
    { name: 'Found', value: stats.foundChildren || 0 }
  ].filter(d => d.value > 0) : [];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 py-10 sm:py-14">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-2xl sm:text-3xl font-bold font-[var(--font-heading)]">📊 Analytics Dashboard</h1>
        <p className="text-[var(--color-text-secondary)] text-sm mt-1">Real-time festival safety and engagement metrics</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5 mb-10">
        <StatsCard icon={<HiUsers />} label="Total Children" value={stats?.totalChildren || 0} color="primary" />
        <StatsCard icon={<HiEye />} label="Total QR Scans" value={stats?.totalScans || 0} color="info" />
        <StatsCard icon={<HiExclamation />} label="Lost Children" value={stats?.lostChildren || 0} color="danger" />
        <StatsCard icon={<HiCheckCircle />} label="Safe Children" value={stats?.safeChildren || 0} color="success" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-10">
        {/* Bar chart */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[var(--color-border)]">
          <h3 className="text-base sm:text-lg font-bold mb-6 flex items-center gap-2">
            <HiTrendingUp className="text-[var(--color-secondary)]" /> Scans Per Hour (Today)
          </h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={scansPerHour}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ece3da" />
              <XAxis dataKey="hour" tick={{ fill: '#5a5a72', fontSize: 12 }} tickFormatter={h => `${h}:00`} />
              <YAxis tick={{ fill: '#5a5a72', fontSize: 12 }} />
              <Tooltip contentStyle={{ background: '#fff', border: '1px solid #ece3da', borderRadius: '12px', color: '#1a1a2e', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }} />
              <Bar dataKey="count" fill="url(#barGradient)" radius={[6, 6, 0, 0]} />
              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#e63946" />
                  <stop offset="100%" stopColor="#d4a373" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie chart */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[var(--color-border)]">
          <h3 className="text-base sm:text-lg font-bold mb-6">Child Status Distribution</h3>
          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value"
                  label={({ name, value }) => `${name}: ${value}`}>
                  {pieData.map((_, index) => <Cell key={index} fill={COLORS[index]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: '#fff', border: '1px solid #ece3da', borderRadius: '12px' }} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-[280px] text-[var(--color-text-muted)]">No data available yet</div>
          )}
        </div>
      </div>

      {/* Bottom */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        {/* Top promotions */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[var(--color-border)]">
          <h3 className="text-base sm:text-lg font-bold mb-6">🏆 Top Scanned Promotions</h3>
          {topPromotions.length === 0 ? (
            <p className="text-sm text-[var(--color-text-muted)]">No promotions data yet</p>
          ) : (
            <div className="space-y-4">
              {topPromotions.map((promo, i) => (
                <div key={promo._id} className="flex items-center justify-between py-3 border-b border-[var(--color-border)] last:border-0">
                  <div className="flex items-center gap-3.5">
                    <span className="text-sm font-bold text-[var(--color-text-muted)] w-6">#{i + 1}</span>
                    <div>
                      <p className="text-sm font-medium">{promo.title}</p>
                      <p className="text-xs text-[var(--color-text-muted)] mt-0.5">{promo.business?.businessName}</p>
                    </div>
                  </div>
                  <span className="badge badge-safe">{promo.scanCount} scans</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Volunteers */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[var(--color-border)]">
          <h3 className="text-base sm:text-lg font-bold mb-6 flex items-center gap-2">
            <HiUserGroup className="text-[var(--color-accent-dark)]" /> Active Volunteers
          </h3>
          {volunteers.length === 0 ? (
            <p className="text-sm text-[var(--color-text-muted)]">No volunteers data yet</p>
          ) : (
            <div className="space-y-4">
              {volunteers.map((v) => (
                <div key={v._id} className="flex items-center justify-between py-3 border-b border-[var(--color-border)] last:border-0">
                  <div>
                    <p className="text-sm font-medium">{v.name}</p>
                    <p className="text-xs text-[var(--color-text-muted)] mt-0.5">{v.email}</p>
                  </div>
                  <span className="text-sm font-bold text-[var(--color-accent-dark)]">{v.registrationCount} registrations</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
