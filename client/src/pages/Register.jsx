import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { MdChildCare } from 'react-icons/md';
import { HiMail, HiLockClosed, HiUser, HiPhone } from 'react-icons/hi';
import toast from 'react-hot-toast';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', role: 'public' });
  const [loading, setLoading] = useState(false);

  const roles = [
    { value: 'parent', emoji: '👨‍👩‍👧', name: 'Parent' },
    { value: 'volunteer', emoji: '🤝', name: 'Volunteer' },
    { value: 'business_owner', emoji: '🏪', name: 'Business' },
    { value: 'public', emoji: '👤', name: 'Public' }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register(form);
      toast.success('Registration successful!');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in-up" style={{ minHeight: 'calc(100vh - 5rem)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 28px', background: 'linear-gradient(180deg, #fdf6f0, #fff0f3, #fff5ee)' }}>
      <div style={{ width: '100%', maxWidth: '440px' }}>
        <div style={{ background: '#ffffff', borderRadius: '24px', padding: 'clamp(28px, 5vw, 44px)', border: '1px solid #ece3da', boxShadow: '0 8px 48px rgba(26,26,46,0.06)' }}
          className="transition-all duration-500 hover:shadow-[0_12px_48px_rgba(26,26,46,0.12)]"
        >
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <div className="gradient-primary transition-transform duration-300 hover:scale-110 hover:rotate-3" style={{ width: '56px', height: '56px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 18px', boxShadow: '0 4px 16px rgba(26,26,46,0.15)' }}>
              <MdChildCare style={{ color: 'white', fontSize: '28px' }} />
            </div>
            <h1 style={{ fontSize: 'clamp(1.4rem, 4vw, 1.85rem)', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>Create Account</h1>
            <p style={{ fontSize: '0.85rem', color: '#9d9db0', marginTop: '8px' }}>Join the SafeBand safety network</p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: '8px', display: 'block' }}>Full Name</label>
              <div style={{ position: 'relative' }}>
                <HiUser style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#9d9db0', fontSize: '18px' }} />
                <input type="text" className="input-field" style={{ paddingLeft: '42px' }} placeholder="John Doe" value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })} required id="register-name" />
              </div>
            </div>

            <div>
              <label style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: '8px', display: 'block' }}>Email</label>
              <div style={{ position: 'relative' }}>
                <HiMail style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#9d9db0', fontSize: '18px' }} />
                <input type="email" className="input-field" style={{ paddingLeft: '42px' }} placeholder="you@example.com" value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })} required id="register-email" />
              </div>
            </div>

            <div>
              <label style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: '8px', display: 'block' }}>Phone</label>
              <div style={{ position: 'relative' }}>
                <HiPhone style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#9d9db0', fontSize: '18px' }} />
                <input type="tel" className="input-field" style={{ paddingLeft: '42px' }} placeholder="+91 9876543210" value={form.phone}
                  onChange={e => setForm({ ...form, phone: e.target.value })} id="register-phone" />
              </div>
            </div>

            <div>
              <label style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: '8px', display: 'block' }}>Password</label>
              <div style={{ position: 'relative' }}>
                <HiLockClosed style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#9d9db0', fontSize: '18px' }} />
                <input type="password" className="input-field" style={{ paddingLeft: '42px' }} placeholder="Min 6 characters" value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })} required id="register-password" />
              </div>
            </div>

            <div>
              <label style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: '10px', display: 'block' }}>I am a...</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
                {roles.map(r => (
                  <button key={r.value} type="button"
                    style={{
                      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px',
                      padding: '14px 8px', borderRadius: '14px', fontSize: '0.85rem', fontWeight: 500,
                      border: form.role === r.value ? '2px solid #e63946' : '2px solid #ece3da',
                      background: form.role === r.value ? 'rgba(230,57,70,0.05)' : 'transparent',
                      color: form.role === r.value ? '#e63946' : '#5a5a72',
                      cursor: 'pointer', transition: 'all 0.3s ease'
                    }}
                    className="hover:scale-[1.03]"
                    onClick={() => setForm({ ...form, role: r.value })}
                  >
                    <span style={{ fontSize: '1.3rem' }}>{r.emoji}</span>
                    <span>{r.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <button type="submit" className="btn-primary" style={{ width: '100%', padding: '14px', fontSize: '0.95rem', cursor: 'pointer', marginTop: '4px' }}
              disabled={loading} id="register-submit">
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <p style={{ textAlign: 'center', fontSize: '0.85rem', color: '#9d9db0', marginTop: '28px' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: '#e63946', fontWeight: 600 }}>Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
