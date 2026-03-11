import { HiTag, HiClock, HiEye } from 'react-icons/hi';

const PromotionCard = ({ promotion }) => {
  const isExpired = new Date(promotion?.expiryDate) < new Date();
  const isLimitReached = promotion?.scanLimit > 0 && promotion?.scanCount >= promotion?.scanLimit;

  return (
    <div className="glass rounded-2xl p-5 card-hover" id={`promo-card-${promotion?._id}`}>
      <div className="flex items-start justify-between mb-3">
        <h4 className="text-base font-bold">{promotion?.title}</h4>
        {(isExpired || isLimitReached) ? (
          <span className="badge badge-lost">Expired</span>
        ) : (
          <span className="badge badge-safe">Active</span>
        )}
      </div>

      {promotion?.description && (
        <p className="text-sm text-[var(--color-text-secondary)] mb-4 leading-relaxed">
          {promotion.description}
        </p>
      )}

      <div className="flex items-center gap-4 mb-4 text-sm">
        <div className="flex items-center gap-1.5 text-[var(--color-secondary)]">
          <HiTag />
          <span className="font-mono font-bold">{promotion?.couponCode}</span>
        </div>
        <div className="flex items-center gap-1.5 text-[var(--color-text-secondary)]">
          <HiClock />
          <span>{new Date(promotion?.expiryDate).toLocaleDateString()}</span>
        </div>
        <div className="flex items-center gap-1.5 text-[var(--color-text-secondary)]">
          <HiEye />
          <span>{promotion?.scanCount} scans</span>
        </div>
      </div>

      {promotion?.business && (
        <div className="pt-3 border-t border-[var(--color-border)]">
          <p className="text-xs text-[var(--color-text-secondary)]">
            by <span className="font-semibold text-[var(--color-accent)]">{promotion.business.businessName}</span>
          </p>
        </div>
      )}
    </div>
  );
};

export default PromotionCard;
