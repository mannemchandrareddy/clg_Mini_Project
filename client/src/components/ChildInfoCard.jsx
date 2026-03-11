import { HiPhone } from 'react-icons/hi';
import { MdChildCare } from 'react-icons/md';

const ChildInfoCard = ({ child, showActions = false, onStatusChange }) => {
  const statusColors = {
    safe: 'badge-safe',
    lost: 'badge-lost',
    found: 'badge-found'
  };

  const statusEmojis = {
    safe: '✅',
    lost: '🚨',
    found: '🔍'
  };

  return (
    <div className="bg-white rounded-2xl p-6 sm:p-7 border border-[var(--color-border)] card-hover" id={`child-card-${child?._id}`}>
      <div className="flex items-start justify-between mb-5">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center shadow-sm">
            <MdChildCare className="text-white text-xl" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold">{child?.name}</h3>
            <p className="text-sm text-[var(--color-text-muted)]">Age: {child?.age} years</p>
          </div>
        </div>
        <span className={`badge ${statusColors[child?.status] || 'badge-safe'}`}>
          {statusEmojis[child?.status]} {child?.status?.toUpperCase()}
        </span>
      </div>

      <div className="space-y-3.5 mb-5">
        <div className="flex items-center gap-2.5 text-sm">
          <span className="text-[var(--color-text-muted)]">Parent:</span>
          <span className="font-medium">{child?.parentName}</span>
        </div>
        <div className="flex items-center gap-2.5 text-sm">
          <HiPhone className="text-[var(--color-accent-dark)]" />
          <a href={`tel:${child?.parentPhone}`} className="font-medium text-[var(--color-accent-dark)]">
            {child?.parentPhone}
          </a>
        </div>
        <div className="flex items-center gap-2.5 text-sm">
          <HiPhone className="text-[var(--color-secondary)]" />
          <span className="text-[var(--color-text-muted)]">Emergency:</span>
          <a href={`tel:${child?.emergencyContact}`} className="font-medium text-[var(--color-secondary)]">
            {child?.emergencyContact}
          </a>
        </div>
      </div>

      {showActions && onStatusChange && (
        <div className="flex flex-wrap gap-2.5 pt-5 border-t border-[var(--color-border)]">
          {child?.status !== 'safe' && (
            <button onClick={() => onStatusChange(child._id, 'safe')}
              className="btn-secondary text-xs py-2 px-4 cursor-pointer">✅ Mark Safe</button>
          )}
          {child?.status !== 'lost' && (
            <button onClick={() => onStatusChange(child._id, 'lost')}
              className="btn-danger text-xs py-2 px-4 cursor-pointer">🚨 Mark Lost</button>
          )}
          {child?.status === 'lost' && (
            <button onClick={() => onStatusChange(child._id, 'found')}
              className="btn-primary text-xs py-2 px-4 cursor-pointer">🔍 Mark Found</button>
          )}
        </div>
      )}
    </div>
  );
};

export default ChildInfoCard;
