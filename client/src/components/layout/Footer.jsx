import { Link } from 'react-router-dom';
import { MdChildCare } from 'react-icons/md';
import { HiHeart } from 'react-icons/hi';

const Footer = () => {
  return (
    <footer className="border-t border-[var(--color-border)] mt-auto bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {/* Brand */}
          <div className="sm:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center shadow-sm transition-transform duration-300 hover:scale-110">
                <MdChildCare className="text-white text-lg" />
              </div>
              <span className="text-lg sm:text-xl font-bold font-[var(--font-heading)] text-gradient">SafeBand</span>
            </div>
            <p className="text-[var(--color-text-secondary)] text-xs sm:text-sm max-w-sm leading-relaxed mb-3">
              Smart QR Wristbands for Child Safety and Business Promotion at Large Festivals.
            </p>
            <p className="text-xs text-[var(--color-text-muted)] flex items-center gap-1">
              Made with <HiHeart className="text-[var(--color-secondary)] transition-transform duration-300 hover:scale-125" /> for festival safety
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-3 sm:mb-4 text-[10px] sm:text-xs uppercase tracking-widest text-[var(--color-text-muted)]">Quick Links</h4>
            <ul className="space-y-2 sm:space-y-2.5">
              {[
                { to: '/', label: 'Home' },
                { to: '/about', label: 'About SafeBand' },
                { to: '/login', label: 'Login' },
                { to: '/register', label: 'Register' }
              ].map((link, i) => (
                <li key={i}>
                  <Link to={link.to} className="text-xs sm:text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-secondary)] transition-all duration-300 hover:pl-1">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-3 sm:mb-4 text-[10px] sm:text-xs uppercase tracking-widest text-[var(--color-text-muted)]">Emergency</h4>
            <ul className="space-y-2 sm:space-y-2.5 text-xs sm:text-sm text-[var(--color-text-secondary)]">
              <li>📞 Emergency: 112</li>
              <li>📧 support@safeband.app</li>
              <li>📍 Medaram, Telangana</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[var(--color-border)] mt-8 pt-6 sm:pt-8 text-center">
          <p className="text-[10px] sm:text-xs text-[var(--color-text-muted)]">
            © {new Date().getFullYear()} SafeBand. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
