import { useState, useEffect } from 'react';
import { getBusinesses, registerBusiness } from '../services/businessService';
import { createPromotion, getPromotionsByBusiness, deletePromotion } from '../services/promotionService';
import { useAuth } from '../hooks/useAuth';
import PromotionCard from '../components/PromotionCard';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';
import { HiPlus, HiTrash, HiOfficeBuilding } from 'react-icons/hi';

const BusinessDashboard = () => {
  const { user } = useAuth();
  const [businesses, setBusinesses] = useState([]);
  const [promotions, setPromotions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showBizForm, setShowBizForm] = useState(false);
  const [showPromoForm, setShowPromoForm] = useState(false);

  const [bizForm, setBizForm] = useState({ businessName: '', ownerName: '', phone: '', description: '', category: '' });
  const [promoForm, setPromoForm] = useState({ businessId: '', title: '', description: '', couponCode: '', expiryDate: '', scanLimit: '' });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const bizRes = await getBusinesses();
      setBusinesses(bizRes.data.data);

      if (bizRes.data.data.length > 0) {
        const promoRes = await getPromotionsByBusiness(bizRes.data.data[0]._id);
        setPromotions(promoRes.data.data);
        setPromoForm(prev => ({ ...prev, businessId: bizRes.data.data[0]._id }));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterBusiness = async (e) => {
    e.preventDefault();
    try {
      await registerBusiness(bizForm);
      toast.success('Business registered! Awaiting admin approval.');
      setShowBizForm(false);
      setBizForm({ businessName: '', ownerName: '', phone: '', description: '', category: '' });
      loadData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    }
  };

  const handleCreatePromotion = async (e) => {
    e.preventDefault();
    try {
      await createPromotion({
        ...promoForm,
        scanLimit: parseInt(promoForm.scanLimit) || 0
      });
      toast.success('Promotion created!');
      setShowPromoForm(false);
      setPromoForm(prev => ({ ...prev, title: '', description: '', couponCode: '', expiryDate: '', scanLimit: '' }));
      loadData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create promotion');
    }
  };

  const handleDeletePromo = async (id) => {
    try {
      await deletePromotion(id);
      toast.success('Promotion deleted');
      loadData();
    } catch { toast.error('Delete failed'); }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold font-[var(--font-heading)]">Business Dashboard</h1>
          <p className="text-[var(--color-text-secondary)]">Manage promotions and track engagement</p>
        </div>
        <div className="flex gap-3">
          {businesses.length === 0 && (
            <button onClick={() => setShowBizForm(true)} className="btn-primary text-sm cursor-pointer">
              <HiOfficeBuilding /> Register Business
            </button>
          )}
          {businesses.length > 0 && businesses[0].approved && (
            <button onClick={() => setShowPromoForm(true)} className="btn-primary text-sm cursor-pointer">
              <HiPlus /> Create Promotion
            </button>
          )}
        </div>
      </div>

      {/* Business Info */}
      {businesses.length > 0 && (
        <div className="glass rounded-2xl p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold">{businesses[0].businessName}</h2>
              <p className="text-sm text-[var(--color-text-secondary)]">{businesses[0].description}</p>
              <p className="text-sm text-[var(--color-text-secondary)] mt-1">Owner: {businesses[0].ownerName} • {businesses[0].phone}</p>
            </div>
            <span className={`badge ${businesses[0].approved ? 'badge-safe' : 'badge-lost'}`}>
              {businesses[0].approved ? '✅ Approved' : '⏳ Pending'}
            </span>
          </div>
        </div>
      )}

      {/* Register Business Form Modal */}
      {showBizForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="glass rounded-3xl p-8 max-w-md w-full">
            <h3 className="text-xl font-bold mb-6">Register Your Business</h3>
            <form onSubmit={handleRegisterBusiness} className="space-y-4">
              <input className="input-field" placeholder="Business Name *" required value={bizForm.businessName}
                onChange={e => setBizForm({ ...bizForm, businessName: e.target.value })} />
              <input className="input-field" placeholder="Owner Name *" required value={bizForm.ownerName}
                onChange={e => setBizForm({ ...bizForm, ownerName: e.target.value })} />
              <input className="input-field" placeholder="Phone *" required value={bizForm.phone}
                onChange={e => setBizForm({ ...bizForm, phone: e.target.value })} />
              <textarea className="input-field" placeholder="Description" rows={3} value={bizForm.description}
                onChange={e => setBizForm({ ...bizForm, description: e.target.value })} />
              <input className="input-field" placeholder="Category (e.g., food, crafts)" value={bizForm.category}
                onChange={e => setBizForm({ ...bizForm, category: e.target.value })} />
              <div className="flex gap-3">
                <button type="submit" className="btn-primary flex-1 justify-center cursor-pointer">Register</button>
                <button type="button" onClick={() => setShowBizForm(false)} className="btn-secondary cursor-pointer">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Create Promotion Form Modal */}
      {showPromoForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="glass rounded-3xl p-8 max-w-md w-full">
            <h3 className="text-xl font-bold mb-6">Create Promotion</h3>
            <form onSubmit={handleCreatePromotion} className="space-y-4">
              <input className="input-field" placeholder="Promotion Title *" required value={promoForm.title}
                onChange={e => setPromoForm({ ...promoForm, title: e.target.value })} />
              <textarea className="input-field" placeholder="Description" rows={3} value={promoForm.description}
                onChange={e => setPromoForm({ ...promoForm, description: e.target.value })} />
              <input className="input-field" placeholder="Coupon Code (e.g., JATHARA2026) *" required value={promoForm.couponCode}
                onChange={e => setPromoForm({ ...promoForm, couponCode: e.target.value })} />
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-[var(--color-text-secondary)] mb-1 block">Expiry Date *</label>
                  <input type="date" className="input-field" required value={promoForm.expiryDate}
                    onChange={e => setPromoForm({ ...promoForm, expiryDate: e.target.value })} />
                </div>
                <div>
                  <label className="text-xs text-[var(--color-text-secondary)] mb-1 block">Scan Limit (0=unlimited)</label>
                  <input type="number" className="input-field" placeholder="0" value={promoForm.scanLimit}
                    onChange={e => setPromoForm({ ...promoForm, scanLimit: e.target.value })} />
                </div>
              </div>
              <div className="flex gap-3">
                <button type="submit" className="btn-primary flex-1 justify-center cursor-pointer">Create</button>
                <button type="button" onClick={() => setShowPromoForm(false)} className="btn-secondary cursor-pointer">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Promotions List */}
      <h2 className="text-xl font-bold mb-4">Your Promotions</h2>
      {promotions.length === 0 ? (
        <div className="glass rounded-2xl p-8 text-center">
          <p className="text-[var(--color-text-secondary)]">
            {businesses.length === 0
              ? 'Register your business first to create promotions.'
              : businesses[0].approved
                ? 'No promotions yet. Create your first promotion!'
                : 'Your business is pending admin approval. Please wait.'
            }
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {promotions.map(promo => (
            <div key={promo._id} className="relative group">
              <PromotionCard promotion={promo} />
              <button
                onClick={() => handleDeletePromo(promo._id)}
                className="absolute top-3 right-3 p-2 rounded-lg bg-[rgba(239,71,111,0.2)] text-[var(--color-danger)] opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
              >
                <HiTrash />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BusinessDashboard;
