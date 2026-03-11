import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getChildren, updateChildStatus } from '../services/childService';
import { useNotifications } from '../hooks/useNotifications';
import ChildInfoCard from '../components/ChildInfoCard';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';
import { HiPlus, HiSearch, HiBell } from 'react-icons/hi';

const VolunteerDashboard = () => {
  const [children, setChildren] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');
  const { notifications, unreadCount, readNotification } = useNotifications();

  useEffect(() => { loadChildren(); }, [filter]);

  const loadChildren = async () => {
    try {
      const params = {};
      if (filter) params.status = filter;
      const res = await getChildren(params);
      setChildren(res.data.data);
    } catch (err) { toast.error('Failed to load children'); }
    finally { setLoading(false); }
  };

  const handleStatusChange = async (childId, status) => {
    try { await updateChildStatus(childId, { status }); toast.success(`Status updated to ${status}`); loadChildren(); }
    catch { toast.error('Failed to update status'); }
  };

  const filtered = children.filter(c =>
    c.name?.toLowerCase().includes(search.toLowerCase()) ||
    c.parentName?.toLowerCase().includes(search.toLowerCase()) ||
    c.parentPhone?.includes(search)
  );

  if (loading) return <LoadingSpinner />;

  return (
    <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 py-10 sm:py-14">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-[var(--font-heading)]">Volunteer Dashboard</h1>
          <p className="text-[var(--color-text-secondary)] text-sm mt-1">Register children and manage QR wristbands</p>
        </div>
        <div className="flex gap-3">
          <Link to="/register-child" className="btn-primary no-underline text-sm py-2.5 px-5" id="register-child-btn">
            <HiPlus /> Register Child
          </Link>
          <Link to="/lost-children" className="btn-danger no-underline text-sm py-2.5 px-5">🚨 Lost Alerts</Link>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-4 sm:gap-5 mb-10">
        <div className="bg-white rounded-2xl border border-[var(--color-border)] p-5 sm:p-6 text-center">
          <p className="text-2xl sm:text-3xl font-bold text-[var(--color-primary)]">{children.length}</p>
          <p className="text-xs text-[var(--color-text-muted)] mt-1.5">Total Registered</p>
        </div>
        <div className="bg-white rounded-2xl border border-[var(--color-border)] p-5 sm:p-6 text-center">
          <p className="text-2xl sm:text-3xl font-bold text-[var(--color-danger)]">{children.filter(c => c.status === 'lost').length}</p>
          <p className="text-xs text-[var(--color-text-muted)] mt-1.5">Lost</p>
        </div>
        <div className="bg-white rounded-2xl border border-[var(--color-border)] p-5 sm:p-6 text-center">
          <p className="text-2xl sm:text-3xl font-bold text-[var(--color-success)]">{children.filter(c => c.status === 'safe').length}</p>
          <p className="text-xs text-[var(--color-text-muted)] mt-1.5">Safe</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Children list */}
        <div className="lg:col-span-3">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-6">
            <div className="relative flex-1 w-full">
              <HiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
              <input type="text" className="input-field pl-11 text-sm" placeholder="Search by name, parent, or phone..."
                value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <select className="input-field text-sm w-full sm:w-auto" value={filter} onChange={e => setFilter(e.target.value)}>
              <option value="">All Status</option>
              <option value="safe">Safe</option>
              <option value="lost">Lost</option>
              <option value="found">Found</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filtered.map(child => (
              <ChildInfoCard key={child._id} child={child} showActions={true} onStatusChange={handleStatusChange} />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="bg-white rounded-2xl border border-[var(--color-border)] p-10 text-center">
              <p className="text-[var(--color-text-muted)]">No children found. Register a child to get started.</p>
            </div>
          )}
        </div>

        {/* Notifications */}
        <div>
          <h3 className="text-base sm:text-lg font-bold mb-5 flex items-center gap-2">
            <HiBell className="text-[var(--color-accent-dark)]" /> Notifications
            {unreadCount > 0 && (<span className="bg-[var(--color-danger)] text-white text-xs px-2 py-0.5 rounded-full">{unreadCount}</span>)}
          </h3>
          <div className="space-y-3 max-h-[600px] overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[var(--color-border)] p-5 text-center text-sm text-[var(--color-text-muted)]">No notifications yet</div>
            ) : (
              notifications.slice(0, 15).map(notif => (
                <div key={notif._id} className={`bg-white rounded-xl border border-[var(--color-border)] p-4 cursor-pointer transition-opacity hover:shadow-md ${notif.read ? 'opacity-60' : ''}`}
                  onClick={() => readNotification(notif._id)}>
                  <p className="text-xs leading-relaxed">{notif.message}</p>
                  <p className="text-[10px] text-[var(--color-text-muted)] mt-2">{new Date(notif.createdAt).toLocaleString()}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VolunteerDashboard;
