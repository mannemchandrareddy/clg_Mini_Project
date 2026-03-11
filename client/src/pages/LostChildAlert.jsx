import { useState, useEffect } from 'react';
import { getChildren, updateChildStatus } from '../services/childService';
import ChildInfoCard from '../components/ChildInfoCard';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';
import { HiSearch, HiExclamation } from 'react-icons/hi';

const LostChildAlert = () => {
  const [children, setChildren] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('lost');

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
    c.name.toLowerCase().includes(search.toLowerCase()) || c.parentName.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <LoadingSpinner />;

  return (
    <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 py-10 sm:py-14">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-10">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-[var(--font-heading)] flex items-center gap-3">
            <HiExclamation className="text-[var(--color-danger)]" /> Lost Child Alerts
          </h1>
          <p className="text-[var(--color-text-secondary)] text-sm mt-1">Monitor and manage lost child reports in real-time</p>
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <HiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
            <input type="text" className="input-field pl-11 text-sm" placeholder="Search by name..." value={search}
              onChange={e => setSearch(e.target.value)} id="search-children" />
          </div>
          <select className="input-field text-sm w-auto" value={filter} onChange={e => setFilter(e.target.value)} id="status-filter">
            <option value="">All</option>
            <option value="lost">Lost</option>
            <option value="found">Found</option>
            <option value="safe">Safe</option>
          </select>
        </div>
      </div>

      {children.filter(c => c.status === 'lost').length > 0 && filter !== 'safe' && (
        <div className="bg-[rgba(230,57,70,0.06)] border border-[var(--color-danger)] rounded-2xl p-5 mb-8 flex items-center gap-3">
          <span className="text-2xl animate-pulse">🚨</span>
          <p className="font-bold text-[var(--color-danger)]">{children.filter(c => c.status === 'lost').length} child(ren) currently reported as LOST</p>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[var(--color-border)] p-14 text-center">
          <span className="text-5xl mb-5 block">🎉</span>
          <h3 className="text-lg font-bold mb-2">
            {filter === 'lost' ? 'No lost children reported!' : 'No children found matching your criteria'}
          </h3>
          <p className="text-sm text-[var(--color-text-muted)]">
            {filter === 'lost' ? 'All children are safe. Keep monitoring.' : 'Try adjusting your search or filters.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filtered.map(child => (
            <ChildInfoCard key={child._id} child={child} showActions={true} onStatusChange={handleStatusChange} />
          ))}
        </div>
      )}
    </div>
  );
};

export default LostChildAlert;
