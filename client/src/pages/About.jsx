import { Link } from 'react-router-dom';
import { HiShieldCheck, HiQrcode, HiUserGroup, HiPhone, HiChartBar } from 'react-icons/hi';

const About = () => {
  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '48px 28px 64px' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '56px' }}>
        <h1 style={{ fontSize: 'clamp(1.6rem, 5vw, 3rem)', fontWeight: 700, fontFamily: 'var(--font-heading)', marginBottom: '16px' }}>
          About <span className="text-gradient">SafeBand</span>
        </h1>
        <p style={{ fontSize: 'clamp(0.85rem, 2vw, 1.1rem)', color: '#5a5a72', maxWidth: '600px', margin: '0 auto', lineHeight: 1.7 }}>
          A smart festival safety platform to protect children and promote local businesses during massive gatherings.
        </p>
      </div>

      {/* Mission */}
      <div className="card-hover" style={{ background: '#ffffff', borderRadius: '24px', padding: 'clamp(28px, 5vw, 56px)', marginBottom: '48px', border: '1px solid #ece3da', boxShadow: '0 2px 16px rgba(26,26,46,0.04)' }}>
        <h2 className="text-gradient" style={{ fontSize: 'clamp(1.15rem, 3vw, 1.5rem)', fontWeight: 700, marginBottom: '18px' }}>Our Mission</h2>
        <p style={{ color: '#5a5a72', lineHeight: 1.8, marginBottom: '16px', fontSize: 'clamp(0.82rem, 1.8vw, 0.95rem)' }}>
          At festivals like Medaram Jathara, millions gather from across India. Children getting separated from parents is common and terrifying. SafeBand exists to solve this — giving every child a QR wristband that instantly connects them back to their parents.
        </p>
        <p style={{ color: '#5a5a72', lineHeight: 1.8, fontSize: 'clamp(0.82rem, 1.8vw, 0.95rem)' }}>
          Beyond safety, we empower local businesses and vendors to reach attendees through our integrated promotion platform, creating a complete ecosystem.
        </p>
      </div>

      {/* System Roles */}
      <div style={{ marginBottom: '48px' }}>
        <h2 style={{ fontSize: 'clamp(1.15rem, 3vw, 1.5rem)', fontWeight: 700, fontFamily: 'var(--font-heading)', marginBottom: '32px', textAlign: 'center' }}>System Roles</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))', gap: '18px' }}>
          {[
            { title: 'Super Admin', desc: 'Manage the festival, approve businesses, view analytics, coordinate.', icon: <HiChartBar />, color: 'from-[var(--color-secondary)] to-[var(--color-secondary-dark)]' },
            { title: 'Volunteer', desc: 'Register children, assign QR wristbands, update statuses, respond to alerts.', icon: <HiUserGroup />, color: 'from-[var(--color-primary)] to-[var(--color-primary-light)]' },
            { title: 'Business Owner', desc: 'Create promotions, manage coupons, and track QR engagement.', icon: <HiQrcode />, color: 'from-[var(--color-accent)] to-[var(--color-accent-dark)]' },
            { title: 'Parent', desc: 'Register children, update contacts, receive real-time notifications.', icon: <HiShieldCheck />, color: 'from-[var(--color-success)] to-[#1e7d5a]' },
            { title: 'Public User', desc: 'Scan QR codes to view safety info, call parents, or notify volunteers.', icon: <HiPhone />, color: 'from-[var(--color-info)] to-[#2a6e8a]' }
          ].map((role, i) => (
            <div key={i} className="card-hover group" style={{ background: '#ffffff', borderRadius: '16px', padding: '28px', border: '1px solid #ece3da' }}>
              <div className={`icon-box bg-gradient-to-br ${role.color}`} style={{ width: '48px', height: '48px', borderRadius: '12px', color: 'white', fontSize: '20px', marginBottom: '18px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
                {role.icon}
              </div>
              <h3 style={{ fontSize: 'clamp(0.9rem, 2vw, 1.1rem)', fontWeight: 700, marginBottom: '8px' }}>{role.title}</h3>
              <p style={{ fontSize: 'clamp(0.78rem, 1.8vw, 0.9rem)', color: '#5a5a72', lineHeight: 1.7 }}>{role.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* QR Workflow */}
      <div style={{ background: '#ffffff', borderRadius: '24px', padding: 'clamp(28px, 5vw, 48px)', marginBottom: '48px', border: '1px solid #ece3da', boxShadow: '0 2px 16px rgba(26,26,46,0.04)' }}>
        <h2 className="text-gradient" style={{ fontSize: 'clamp(1.15rem, 3vw, 1.5rem)', fontWeight: 700, marginBottom: '28px' }}>QR Code Workflow</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
          {[
            { step: 1, title: 'Child Registration', desc: 'Volunteer or parent registers the child. A unique QR is generated.' },
            { step: 2, title: 'QR Wristband', desc: 'The QR is printed and attached as a wristband to the child.' },
            { step: 3, title: 'QR Scan', desc: "Anyone can scan to see the child's name, parent phone, and action buttons." },
            { step: 4, title: 'Take Action', desc: 'Call parent directly or report child found. Volunteers are notified instantly.' },
            { step: 5, title: 'Reunion', desc: 'Location is logged, volunteers dispatched, child reunited with family.' }
          ].map((item, i) => (
            <div key={i} className="group" style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
              <div className="transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6" style={{ width: '40px', height: '40px', minWidth: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, #e63946, #b5835a)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: '0.85rem', boxShadow: '0 4px 12px rgba(0,0,0,0.12)' }}>
                {item.step}
              </div>
              <div style={{ paddingTop: '2px' }}>
                <h4 style={{ fontWeight: 700, marginBottom: '4px', fontSize: 'clamp(0.85rem, 1.8vw, 1rem)' }} className="transition-colors duration-300 group-hover:text-[var(--color-secondary)]">{item.title}</h4>
                <p style={{ fontSize: 'clamp(0.78rem, 1.6vw, 0.9rem)', color: '#5a5a72', lineHeight: 1.7 }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{ textAlign: 'center' }}>
        <Link to="/register" className="btn-primary no-underline" style={{ padding: '14px 36px', fontSize: 'clamp(0.85rem, 2vw, 1rem)' }}>
          Join SafeBand Today
        </Link>
      </div>
    </div>
  );
};

export default About;
