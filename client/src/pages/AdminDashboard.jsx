import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getDashboardStats } from '../services/analyticsService';
import { getChildren, updateChildStatus } from '../services/childService';
import { getBusinesses, approveBusiness } from '../services/businessService';
import StatsCard from '../components/StatsCard';
import ChildInfoCard from '../components/ChildInfoCard';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';
import { HiUsers, HiQrcode, HiEye, HiExclamation, HiCheckCircle, HiOfficeBuilding, HiUserGroup, HiCalendar } from 'react-icons/hi';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [recentChildren, setRecentChildren] = useState([]);
  const [pendingBusinesses, setPendingBusinesses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    try {
      const [statsRes, childrenRes, businessRes] = await Promise.all([
        getDashboardStats(), getChildren({ limit: 6 }), getBusinesses({ approved: 'false' })
      ]);
      setStats(statsRes.data.data);
      setRecentChildren(childrenRes.data.data);
      setPendingBusinesses(businessRes.data.data);
    } catch (err) { toast.error('Failed to load dashboard data'); }
    finally { setLoading(false); }
  };

  const handleStatusChange = async (childId, status) => {
    try { await updateChildStatus(childId, { status }); toast.success(`Status updated to ${status}`); loadData(); }
    catch { toast.error('Failed to update status'); }
  };

  const handleApproveBusiness = async (id) => {
    try { await approveBusiness(id); toast.success('Business approved!'); loadData(); }
    catch { toast.error('Failed to approve business'); }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 py-10 sm:py-14">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-[var(--font-heading)]">Admin Dashboard</h1>
          <p className="text-[var(--color-text-secondary)] text-sm mt-1">Festival safety overview and management</p>
        </div>
        <Link to="/analytics" className="btn-primary no-underline text-sm py-2.5 px-5">📊 View Analytics</Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-10">
        <StatsCard icon={<HiUsers />} label="Total Children" value={stats?.totalChildren || 0} color="primary" />
        <StatsCard icon={<HiEye />} label="Total QR Scans" value={stats?.totalScans || 0} color="info" />
        <StatsCard icon={<HiExclamation />} label="Lost Children" value={stats?.lostChildren || 0} color="danger" />
        <StatsCard icon={<HiCheckCircle />} label="Found Children" value={stats?.foundChildren || 0} color="success" />
        <StatsCard icon={<HiCalendar />} label="Today's Scans" value={stats?.todayScans || 0} color="secondary" />
        <StatsCard icon={<HiCalendar />} label="Today's Registrations" value={stats?.todayRegistrations || 0} color="accent" />
        <StatsCard icon={<HiOfficeBuilding />} label="Businesses" value={stats?.totalBusinesses || 0} color="warning" />
        <StatsCard icon={<HiUserGroup />} label="Volunteers" value={stats?.totalVolunteers || 0} color="info" />
      </div>

      {/* Lost alert */}
      {stats?.lostChildren > 0 && (
        <div className="bg-[rgba(230,57,70,0.06)] border border-[var(--color-danger)] rounded-2xl p-5 mb-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-2xl animate-pulse">🚨</span>
            <p className="font-bold text-[var(--color-danger)]">{stats.lostChildren} lost child(ren) require attention!</p>
          </div>
          <Link to="/lost-children" className="btn-danger text-sm py-2.5 px-5 no-underline">View Alerts</Link>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg sm:text-xl font-bold">Recent Registrations</h2>
            <Link to="/lost-children" className="text-sm text-[var(--color-secondary)] hover:underline">View All →</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {recentChildren.map(child => (
              <ChildInfoCard key={child._id} child={child} showActions={true} onStatusChange={handleStatusChange} />
            ))}
          </div>
        </div>

        {/* Pending */}
        <div>
          <h2 className="text-lg sm:text-xl font-bold mb-6">Pending Approvals</h2>
          <div className="space-y-4">
            {pendingBusinesses.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[var(--color-border)] p-6 text-center text-sm text-[var(--color-text-muted)]">No pending approvals ✅</div>
            ) : (
              pendingBusinesses.map(biz => (
                <div key={biz._id} className="bg-white rounded-2xl border border-[var(--color-border)] p-5">
                  <h4 className="font-bold text-sm mb-1">{biz.businessName}</h4>
                  <p className="text-xs text-[var(--color-text-muted)] mb-2">{biz.ownerName} • {biz.phone}</p>
                  <p className="text-xs text-[var(--color-text-secondary)] mb-4 leading-relaxed">{biz.description}</p>
                  <button onClick={() => handleApproveBusiness(biz._id)} className="btn-secondary text-xs py-2 px-4 w-full cursor-pointer">✅ Approve</button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
