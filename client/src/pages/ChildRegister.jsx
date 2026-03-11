import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerChild } from '../services/childService';
import QRDisplay from '../components/QRDisplay';
import toast from 'react-hot-toast';
import { MdChildCare } from 'react-icons/md';

const ChildRegister = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '', age: '', parentName: '', parentPhone: '', emergencyContact: '', notes: ''
  });
  const [loading, setLoading] = useState(false);
  const [registeredChild, setRegisteredChild] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await registerChild({ ...form, age: parseInt(form.age) });
      setRegisteredChild(res.data.data);
      toast.success('Child registered successfully! QR wristband generated.');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setForm({ name: '', age: '', parentName: '', parentPhone: '', emergencyContact: '', notes: '' });
    setRegisteredChild(null);
  };

  if (registeredChild) {
    return (
      <div className="max-w-xl mx-auto px-6 py-16">
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[var(--color-border)] text-center shadow-sm">
          <div className="w-16 h-16 rounded-full bg-[rgba(45,157,120,0.12)] flex items-center justify-center mx-auto mb-5">
            <span className="text-3xl">✅</span>
          </div>
          <h2 className="text-2xl font-bold font-[var(--font-heading)] mb-3">Child Registered!</h2>
          <p className="text-[var(--color-text-secondary)] mb-8">
            <strong>{registeredChild.name}</strong> has been registered. Print this QR for the wristband.
          </p>
          <QRDisplay qrCodeURL={registeredChild.qrCodeURL} childName={registeredChild.name} size="lg" />
          <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
            <button onClick={resetForm} className="btn-primary py-3 px-6 cursor-pointer" id="register-another">Register Another</button>
            <button onClick={() => navigate('/volunteer')} className="btn-outline py-3 px-6 cursor-pointer">Back to Dashboard</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto px-6 py-16">
      <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[var(--color-border)] shadow-sm">
        <div className="text-center mb-10">
          <div className="w-16 h-16 rounded-2xl gradient-accent flex items-center justify-center mx-auto mb-5 shadow-md">
            <MdChildCare className="text-white text-3xl" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-[var(--font-heading)]">Register Child</h1>
          <p className="text-sm text-[var(--color-text-muted)] mt-2">Generate a QR wristband for child safety</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="text-sm font-semibold mb-2 block">Child's Name *</label>
              <input type="text" className="input-field" placeholder="Full name" value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })} required id="child-name" />
            </div>
            <div>
              <label className="text-sm font-semibold mb-2 block">Age *</label>
              <input type="number" className="input-field" placeholder="Age" min="0" max="18" value={form.age}
                onChange={e => setForm({ ...form, age: e.target.value })} required id="child-age" />
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold mb-2 block">Parent Name *</label>
            <input type="text" className="input-field" placeholder="Parent's full name" value={form.parentName}
              onChange={e => setForm({ ...form, parentName: e.target.value })} required id="parent-name" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="text-sm font-semibold mb-2 block">Parent Phone *</label>
              <input type="tel" className="input-field" placeholder="+91 9876543210" value={form.parentPhone}
                onChange={e => setForm({ ...form, parentPhone: e.target.value })} required id="parent-phone" />
            </div>
            <div>
              <label className="text-sm font-semibold mb-2 block">Emergency Contact *</label>
              <input type="tel" className="input-field" placeholder="+91 9876543210" value={form.emergencyContact}
                onChange={e => setForm({ ...form, emergencyContact: e.target.value })} required id="emergency-contact" />
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold mb-2 block">Notes (Optional)</label>
            <textarea className="input-field" placeholder="Any medical conditions or special notes..." rows={3} value={form.notes}
              onChange={e => setForm({ ...form, notes: e.target.value })} id="child-notes" />
          </div>

          <button type="submit" className="btn-primary w-full py-3.5 text-base cursor-pointer mt-2" disabled={loading} id="register-child-submit">
            {loading ? 'Registering...' : '🎪 Register & Generate QR'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChildRegister;
