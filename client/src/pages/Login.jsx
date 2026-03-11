import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { MdChildCare } from 'react-icons/md';
import { HiMail, HiLockClosed } from 'react-icons/hi';
import toast from 'react-hot-toast';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await login(form);
      toast.success(`Welcome back, ${data.user.name}!`);
      const role = data.user.role;
      if (role === 'super_admin') navigate('/admin');
      else if (role === 'volunteer') navigate('/volunteer');
      else if (role === 'business_owner') navigate('/business');
      else if (role === 'parent') navigate('/volunteer');
      else navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in-up" style={{ minHeight: 'calc(100vh - 5rem)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 28px', background: 'linear-gradient(180deg, #fdf6f0, #fff0f3, #fff5ee)' }}>
      <div style={{ width: '100%', maxWidth: '420px' }}>
        <div style={{ background: '#ffffff', borderRadius: '24px', padding: 'clamp(28px, 5vw, 44px)', border: '1px solid #ece3da', boxShadow: '0 8px 48px rgba(26,26,46,0.06)' }}
          className="transition-all duration-500 hover:shadow-[0_12px_48px_rgba(26,26,46,0.12)]"
        >
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '36px' }}>
            <div className="gradient-primary transition-transform duration-300 hover:scale-110 hover:rotate-3" style={{ width: '56px', height: '56px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 18px', boxShadow: '0 4px 16px rgba(26,26,46,0.15)' }}>
              <MdChildCare style={{ color: 'white', fontSize: '28px' }} />
            </div>
            <h1 style={{ fontSize: 'clamp(1.4rem, 4vw, 1.85rem)', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>Welcome Back</h1>
            <p style={{ fontSize: '0.85rem', color: '#9d9db0', marginTop: '8px' }}>Sign in to your SafeBand account</p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <label style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: '8px', display: 'block', color: '#1a1a2e' }}>Email</label>
              <div style={{ position: 'relative' }}>
                <HiMail style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#9d9db0', fontSize: '18px' }} />
                <input type="email" className="input-field" style={{ paddingLeft: '42px' }} placeholder="you@example.com"
                  value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required id="login-email" />
              </div>
            </div>

            <div>
              <label style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: '8px', display: 'block', color: '#1a1a2e' }}>Password</label>
              <div style={{ position: 'relative' }}>
                <HiLockClosed style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#9d9db0', fontSize: '18px' }} />
                <input type="password" className="input-field" style={{ paddingLeft: '42px' }} placeholder="••••••••"
                  value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required id="login-password" />
              </div>
            </div>

            <button type="submit" className="btn-primary" style={{ width: '100%', padding: '14px', fontSize: '0.95rem', cursor: 'pointer', marginTop: '4px' }}
              disabled={loading} id="login-submit">
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <p style={{ textAlign: 'center', fontSize: '0.85rem', color: '#9d9db0', marginTop: '28px' }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color: '#e63946', fontWeight: 600 }}>Register here</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
