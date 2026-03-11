import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getChildById } from '../services/childService';
import { logScan } from '../services/scanService';
import { getPromotions } from '../services/promotionService';
import EmergencyCallButton from '../components/EmergencyCallButton';
import PromotionCard from '../components/PromotionCard';
import ScanAlert from '../components/ScanAlert';
import LoadingSpinner from '../components/LoadingSpinner';
import { MdChildCare } from 'react-icons/md';
import { HiPhone, HiFlag, HiLocationMarker } from 'react-icons/hi';

const ChildScanPage = () => {
  const { id } = useParams();
  const [child, setChild] = useState(null);
  const [promotions, setPromotions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reportSent, setReportSent] = useState(false);

  useEffect(() => {
    loadData();
  }, [id]);

  const loadData = async () => {
    try {
      const [childRes, promoRes] = await Promise.all([
        getChildById(id),
        getPromotions().catch(() => ({ data: { data: [] } }))
      ]);
      setChild(childRes.data.data);
      setPromotions(promoRes.data.data || []);

      // Log the scan with geolocation
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            logScan({
              childId: id,
              action: 'view',
              latitude: pos.coords.latitude,
              longitude: pos.coords.longitude,
              deviceInfo: navigator.userAgent
            }).catch(() => {});
          },
          () => {
            logScan({ childId: id, action: 'view', deviceInfo: navigator.userAgent }).catch(() => {});
          }
        );
      } else {
        logScan({ childId: id, action: 'view', deviceInfo: navigator.userAgent }).catch(() => {});
      }
    } catch (err) {
      setError('Child not found or invalid QR code');
    } finally {
      setLoading(false);
    }
  };

  const handleReportFound = async () => {
    try {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          async (pos) => {
            await logScan({
              childId: id,
              action: 'report_found',
              latitude: pos.coords.latitude,
              longitude: pos.coords.longitude,
              deviceInfo: navigator.userAgent
            });
            setReportSent(true);
          },
          async () => {
            await logScan({ childId: id, action: 'report_found', deviceInfo: navigator.userAgent });
            setReportSent(true);
          }
        );
      } else {
        await logScan({ childId: id, action: 'report_found', deviceInfo: navigator.userAgent });
        setReportSent(true);
      }
    } catch (err) {
      console.error('Report failed:', err);
    }
  };

  const handleCallParent = () => {
    logScan({
      childId: id,
      action: 'call_parent',
      deviceInfo: navigator.userAgent
    }).catch(() => {});
  };

  if (loading) return <LoadingSpinner />;

  if (error) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <div className="glass rounded-3xl p-8 text-center max-w-md">
          <div className="text-5xl mb-4">😔</div>
          <h2 className="text-xl font-bold mb-2">Oops!</h2>
          <p className="text-[var(--color-text-secondary)]">{error}</p>
          <p className="text-sm text-[var(--color-text-secondary)] mt-4">
            If you believe this is an error, please contact festival volunteers.
          </p>
        </div>
      </div>
    );
  }

  const statusColors = { safe: 'badge-safe', lost: 'badge-lost', found: 'badge-found' };

  return (
    <div className="max-w-lg mx-auto px-4 py-8">
      {/* Status alert */}
      {child?.status === 'lost' && (
        <div className="mb-6">
          <ScanAlert
            type="lost"
            message={`This child has been reported LOST. Please help by calling the parent or reporting the child's location.`}
          />
        </div>
      )}

      {reportSent && (
        <div className="mb-6">
          <ScanAlert
            type="found"
            message="Thank you! Volunteers have been notified. Please stay with the child until help arrives."
          />
        </div>
      )}

      {/* Child info card */}
      <div className="glass rounded-3xl p-6 mb-6 glow-border">
        <div className="text-center mb-6">
          <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center mx-auto mb-3">
            <MdChildCare className="text-white text-4xl" />
          </div>
          <h1 className="text-2xl font-bold font-[var(--font-heading)]">{child?.name}</h1>
          <p className="text-[var(--color-text-secondary)]">Age: {child?.age} years</p>
          <span className={`badge ${statusColors[child?.status]} mt-2 inline-block`}>
            {child?.status?.toUpperCase()}
          </span>
        </div>

        <div className="space-y-4 mb-6">
          <div className="flex justify-between items-center py-3 border-b border-[var(--color-border)]">
            <span className="text-sm text-[var(--color-text-secondary)]">Parent</span>
            <span className="font-medium">{child?.parentName}</span>
          </div>
          <div className="flex justify-between items-center py-3 border-b border-[var(--color-border)]">
            <span className="text-sm text-[var(--color-text-secondary)]">Parent Phone</span>
            <a href={`tel:${child?.parentPhone}`} className="font-medium text-[var(--color-accent)]">{child?.parentPhone}</a>
          </div>
          <div className="flex justify-between items-center py-3 border-b border-[var(--color-border)]">
            <span className="text-sm text-[var(--color-text-secondary)]">Emergency</span>
            <a href={`tel:${child?.emergencyContact}`} className="font-medium text-[var(--color-secondary)]">{child?.emergencyContact}</a>
          </div>
          <div className="flex justify-between items-center py-3">
            <span className="text-sm text-[var(--color-text-secondary)]">Festival</span>
            <span className="font-medium text-sm">{child?.festivalId}</span>
          </div>
        </div>

        {/* Action buttons */}
        <div className="space-y-3">
          <div onClick={handleCallParent}>
            <EmergencyCallButton phone={child?.parentPhone} label="📞 Call Parent Now" />
          </div>

          <a
            href={`tel:${child?.emergencyContact}`}
            className="flex items-center justify-center gap-2 w-full py-3 rounded-xl gradient-accent text-white font-bold no-underline transition-all hover:scale-[1.01]"
            id="call-emergency-btn"
          >
            <HiPhone className="text-lg" /> Call Emergency Contact
          </a>

          {!reportSent && (
            <button
              onClick={handleReportFound}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[var(--color-warning)] text-[var(--color-text-dark)] font-bold transition-all hover:scale-[1.01] cursor-pointer"
              id="report-found-btn"
            >
              <HiFlag className="text-lg" /> 🚨 Report Child Found
            </button>
          )}
        </div>
      </div>

      {/* Offline message */}
      <div className="glass rounded-xl p-4 mb-6 text-center">
        <p className="text-xs text-[var(--color-text-secondary)]">
          📱 If you're offline, call the number shown above directly. SafeBand works even without internet using the phone number on the wristband.
        </p>
      </div>

      {/* Promotions */}
      {promotions.length > 0 && (
        <div>
          <h3 className="text-lg font-bold mb-4">🎪 Festival Promotions</h3>
          <div className="space-y-4">
            {promotions.slice(0, 3).map(promo => (
              <PromotionCard key={promo._id} promotion={promo} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ChildScanPage;
