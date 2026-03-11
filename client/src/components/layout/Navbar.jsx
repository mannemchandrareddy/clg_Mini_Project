import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useNotifications } from '../../hooks/useNotifications';
import { HiMenu, HiX, HiBell } from 'react-icons/hi';
import { MdChildCare } from 'react-icons/md';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { unreadCount } = useNotifications();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isAuthPage = ['/login', '/register'].includes(location.pathname);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const getDashboardLink = () => {
    if (!user) return '/login';
    switch (user.role) {
      case 'super_admin': return '/admin';
      case 'volunteer': return '/volunteer';
      case 'business_owner': return '/business';
      case 'parent': return '/volunteer';
      default: return '/';
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/85 backdrop-blur-xl border-b border-[var(--color-border)] transition-all duration-300" style={{ boxShadow: '0 1px 20px rgba(26,26,46,0.04)' }}>
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 no-underline group">
            <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300">
              <MdChildCare className="text-white text-lg" />
            </div>
            <span className="text-xl font-bold font-[var(--font-heading)] text-gradient">SafeBand</span>
          </Link>

          {/* Desktop Links — hide on auth pages */}
          {!isAuthPage && (
            <div className="hidden md:flex items-center gap-8">
              <Link to="/" className="text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-all duration-300 relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-[var(--color-secondary)] after:transition-all after:duration-300 hover:after:w-full">Home</Link>
              <Link to="/about" className="text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-all duration-300 relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-[var(--color-secondary)] after:transition-all after:duration-300 hover:after:w-full">About</Link>
              {user && (
                <Link to={getDashboardLink()} className="text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-all duration-300 relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-[var(--color-secondary)] after:transition-all after:duration-300 hover:after:w-full">Dashboard</Link>
              )}
              {user?.role === 'super_admin' && (
                <Link to="/analytics" className="text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-all duration-300 relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-[var(--color-secondary)] after:transition-all after:duration-300 hover:after:w-full">Analytics</Link>
              )}
            </div>
          )}

          {/* Right section */}
          <div className="flex items-center gap-3">
            {/* Notifications */}
            {user && (
              <button className="p-2.5 rounded-xl hover:bg-[var(--color-bg-input)] transition-all duration-300 relative cursor-pointer hover:scale-105" id="notification-bell">
                <HiBell className="text-xl text-[var(--color-text-secondary)]" />
                {unreadCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-[var(--color-danger)] rounded-full text-[10px] flex items-center justify-center text-white font-bold animate-pulse">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </button>
            )}

            {/* Auth buttons */}
            {user ? (
              <div className="hidden md:flex items-center gap-3">
                <span className="text-sm text-[var(--color-text-secondary)]">
                  {user.name} <span className="badge badge-safe ml-1">{user.role.replace('_', ' ')}</span>
                </span>
                <button onClick={handleLogout} className="btn-outline text-sm py-2 px-4 cursor-pointer" id="logout-btn">
                  Logout
                </button>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-2.5">
                {isAuthPage ? (
                  <Link to="/" className="btn-outline text-sm py-2 px-5 no-underline">← Back to Home</Link>
                ) : (
                  <>
                    <Link to="/login" className="btn-primary text-sm py-2 px-5 no-underline">Login</Link>
                    <Link to="/register" className="btn-outline text-sm py-2 px-5 no-underline">Register</Link>
                  </>
                )}
              </div>
            )}

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2.5 rounded-xl hover:bg-[var(--color-bg-input)] cursor-pointer transition-all duration-300"
              id="mobile-menu-toggle"
            >
              {mobileOpen ? <HiX className="text-xl" /> : <HiMenu className="text-xl" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {mobileOpen && (
          <div className="md:hidden pb-5 border-t border-[var(--color-border)] mt-2 pt-5 space-y-2 bg-white rounded-b-2xl animate-[slideDown_0.2s_ease-out]">
            {!isAuthPage && (
              <>
                <Link to="/" onClick={() => setMobileOpen(false)} className="block py-3 px-4 rounded-xl text-sm font-medium text-[var(--color-text-primary)] hover:bg-[var(--color-bg-input)] transition-all duration-200">🏠 Home</Link>
                <Link to="/about" onClick={() => setMobileOpen(false)} className="block py-3 px-4 rounded-xl text-sm font-medium text-[var(--color-text-primary)] hover:bg-[var(--color-bg-input)] transition-all duration-200">ℹ️ About</Link>
              </>
            )}
            {user && (
              <Link to={getDashboardLink()} onClick={() => setMobileOpen(false)} className="block py-3 px-4 rounded-xl text-sm font-medium text-[var(--color-text-primary)] hover:bg-[var(--color-bg-input)] transition-all duration-200">📊 Dashboard</Link>
            )}
            <div className="pt-3">
              {user ? (
                <button onClick={() => { handleLogout(); setMobileOpen(false); }} className="btn-primary w-full text-sm py-3 cursor-pointer">Logout</button>
              ) : isAuthPage ? (
                <Link to="/" onClick={() => setMobileOpen(false)} className="btn-outline w-full text-center text-sm py-3 no-underline block">← Back to Home</Link>
              ) : (
                <div className="flex gap-3">
                  <Link to="/login" onClick={() => setMobileOpen(false)} className="btn-primary flex-1 text-center text-sm py-3 no-underline">Login</Link>
                  <Link to="/register" onClick={() => setMobileOpen(false)} className="btn-outline flex-1 text-center text-sm py-3 no-underline">Register</Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
