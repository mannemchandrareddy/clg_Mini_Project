import { Link } from 'react-router-dom';
import { HiShieldCheck, HiQrcode, HiUserGroup, HiSpeakerphone, HiLocationMarker, HiLightningBolt } from 'react-icons/hi';
import { MdChildCare } from 'react-icons/md';

const Home = () => {
  const features = [
    { icon: <HiQrcode />, title: 'QR Wristbands', desc: 'Every child gets a unique QR wristband at the festival entrance linking to their safety profile.', color: 'from-[var(--color-secondary)] to-[var(--color-secondary-dark)]' },
    { icon: <HiShieldCheck />, title: 'Instant Safety Info', desc: 'Scan the QR to see parent contacts, emergency info, and connect with volunteers.', color: 'from-[var(--color-primary)] to-[var(--color-primary-light)]' },
    { icon: <HiUserGroup />, title: 'Volunteer Network', desc: 'Real-time alerts to trained volunteers when a lost child is reported.', color: 'from-[var(--color-accent)] to-[var(--color-accent-dark)]' },
    { icon: <HiSpeakerphone />, title: 'Business Promotions', desc: 'Festival vendors promote offers via QR scans — reaching millions of visitors.', color: 'from-[var(--color-info)] to-[#2a6e8a]' },
    { icon: <HiLocationMarker />, title: 'Geo Location Tracking', desc: 'Every scan logs the location, helping trace and locate children faster.', color: 'from-[var(--color-warning)] to-[#c48a00]' },
    { icon: <HiLightningBolt />, title: 'Real-Time Dashboard', desc: 'Live analytics on scans, registrations, safety status, and volunteer activity.', color: 'from-[var(--color-success)] to-[#1e7d5a]' },
  ];

  return (
    <div>
      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #fdf6f0 0%, #fff0f3 40%, #fff5ee 70%, #fef0e6 100%)' }}>
        {/* Decorative blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute rounded-full opacity-30 animate-float"
            style={{ top: '-80px', left: '-80px', width: '320px', height: '320px', background: 'radial-gradient(circle, rgba(255,200,200,0.5) 0%, transparent 70%)' }} />
          <div className="absolute rounded-full opacity-25 animate-float"
            style={{ bottom: '-80px', right: '-80px', width: '400px', height: '400px', animationDelay: '1.5s', background: 'radial-gradient(circle, rgba(254,230,210,0.6) 0%, transparent 70%)' }} />
        </div>

        <div className="relative" style={{ zIndex: 10, maxWidth: '1100px', margin: '0 auto', padding: '64px 28px 48px' }}>
          <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto' }}>
            {/* Badge */}
            <div className="animate-fade-in-up" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 18px', borderRadius: '9999px', background: 'rgba(255,255,255,0.7)', border: '1px solid #ece3da', marginBottom: '28px', fontSize: '13px', color: '#5a5a72', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', backdropFilter: 'blur(8px)' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#2d9d78' }} className="animate-pulse" />
              Protecting Children at Medaram Jathara 2026
            </div>

            {/* Title */}
            <h1 className="animate-fade-in-up" style={{ fontSize: 'clamp(2.5rem, 8vw, 5rem)', fontWeight: 800, fontFamily: 'var(--font-heading)', lineHeight: 1.08, letterSpacing: '-0.02em', marginBottom: '24px', animationDelay: '0.1s' }}>
              <span className="text-gradient">Safe</span><span style={{ color: '#1a1a2e' }}>Band</span>
            </h1>

            {/* Subtitle */}
            <p className="animate-fade-in-up" style={{ fontSize: 'clamp(0.95rem, 2.5vw, 1.35rem)', color: '#5a5a72', marginBottom: '12px', fontWeight: 300, lineHeight: 1.6, animationDelay: '0.2s' }}>
              Smart QR Wristbands for <span style={{ color: '#e63946', fontWeight: 600 }}>Child Safety</span> and{' '}
              <span style={{ color: '#b5835a', fontWeight: 600 }}>Business Promotion</span>
            </p>
            <p className="animate-fade-in-up" style={{ fontSize: 'clamp(0.75rem, 1.8vw, 1rem)', color: '#9d9db0', marginBottom: '36px', maxWidth: '520px', marginInline: 'auto', lineHeight: 1.7, animationDelay: '0.3s' }}>
              When millions gather at the festival, every child deserves protection. SafeBand ensures no child gets lost — and if they do, they're found in minutes.
            </p>

            {/* CTA */}
            <div className="animate-fade-in-up" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px', animationDelay: '0.4s' }}>
              <Link to="/register" className="btn-primary no-underline" style={{ padding: '14px 32px', fontSize: 'clamp(0.85rem, 2vw, 1rem)' }} id="hero-cta">
                <MdChildCare style={{ fontSize: '1.2em' }} /> Get Started
              </Link>
              <Link to="/about" className="btn-outline no-underline" style={{ padding: '14px 32px', fontSize: 'clamp(0.85rem, 2vw, 1rem)' }}>
                Learn More
              </Link>
            </div>

            {/* Stats */}
            <div className="animate-fade-in-up" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginTop: '48px', maxWidth: '380px', marginInline: 'auto', animationDelay: '0.5s' }}>
              {[
                { val: '1M+', label: 'Festival Visitors', cls: 'text-gradient' },
                { val: '24/7', label: 'Active Monitoring', color: '#b5835a' },
                { val: '<5m', label: 'Avg Response', color: '#2d9d78' }
              ].map((s, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <p className={s.cls || ''} style={{ fontSize: 'clamp(1.3rem, 4vw, 2rem)', fontWeight: 700, color: s.color || undefined }}>{s.val}</p>
                  <p style={{ fontSize: '11px', color: '#9d9db0', marginTop: '4px' }}>{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section style={{ padding: '64px 0', background: '#ffffff' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 28px' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 style={{ fontSize: 'clamp(1.3rem, 4vw, 2.2rem)', fontWeight: 700, fontFamily: 'var(--font-heading)', marginBottom: '12px' }}>
              How <span className="text-gradient">SafeBand</span> Works
            </h2>
            <p style={{ color: '#5a5a72', maxWidth: '600px', margin: '0 auto', fontSize: 'clamp(0.8rem, 2vw, 1rem)', lineHeight: 1.6 }}>
              A comprehensive safety ecosystem powered by QR technology, volunteer networks, and real-time analytics.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))', gap: '20px' }}>
            {features.map((f, i) => (
              <div key={i} className="card-hover group" style={{ background: '#ffffff', borderRadius: '16px', padding: '28px', border: '1px solid #ece3da' }}>
                <div className={`icon-box bg-gradient-to-br ${f.color}`} style={{ width: '48px', height: '48px', borderRadius: '12px', color: 'white', fontSize: '20px', marginBottom: '18px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
                  {f.icon}
                </div>
                <h3 style={{ fontSize: 'clamp(0.9rem, 2vw, 1.1rem)', fontWeight: 700, marginBottom: '8px' }}>{f.title}</h3>
                <p style={{ fontSize: 'clamp(0.78rem, 1.8vw, 0.9rem)', color: '#5a5a72', lineHeight: 1.7 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 3-STEP PROCESS ===== */}
      <section style={{ padding: '64px 0', background: 'linear-gradient(180deg, #fff5ee, #fff0f3, #fdf6f0)' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 28px' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 style={{ fontSize: 'clamp(1.3rem, 4vw, 2.2rem)', fontWeight: 700, fontFamily: 'var(--font-heading)', marginBottom: '12px' }}>
              Simple <span className="text-gradient">3-Step</span> Process
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 260px), 1fr))', gap: '40px' }}>
            {[
              { step: '01', title: 'Register', desc: 'Volunteers register children at the entrance and generate QR wristbands with parent contact details.', color: '#e63946' },
              { step: '02', title: 'Wear', desc: 'Children wear the QR wristband throughout the festival. It holds all emergency information.', color: '#b5835a' },
              { step: '03', title: 'Scan', desc: 'If a child is lost, anyone can scan the QR to see contacts and alert volunteers instantly.', color: '#1a1a2e' }
            ].map((item, i) => (
              <div key={i} className="group" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 'clamp(4rem, 12vw, 7rem)', fontWeight: 700, fontFamily: 'var(--font-heading)', color: item.color, opacity: 0.08, lineHeight: 1, marginBottom: '0' }} className="transition-all duration-500 group-hover:opacity-20">
                  {item.step}
                </div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '10px', marginTop: '-32px' }} className="transition-colors duration-300 group-hover:text-[var(--color-secondary)]">{item.title}</h3>
                <p style={{ fontSize: 'clamp(0.78rem, 1.8vw, 0.9rem)', color: '#5a5a72', lineHeight: 1.7, maxWidth: '280px', margin: '0 auto' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section style={{ padding: '64px 0', background: '#ffffff' }}>
        <div style={{ maxWidth: '720px', margin: '0 auto', padding: '0 28px', textAlign: 'center' }}>
          <div className="glow-border transition-all duration-500 hover:shadow-[0_0_60px_var(--color-glow)]" style={{ borderRadius: '24px', padding: 'clamp(32px, 6vw, 64px)', border: '1px solid #ece3da', background: 'linear-gradient(135deg, #fff5ee, #fff0f3, #fdf6f0)' }}>
            <h2 style={{ fontSize: 'clamp(1.2rem, 4vw, 2.2rem)', fontWeight: 700, fontFamily: 'var(--font-heading)', marginBottom: '16px' }}>
              Ready to Make Festivals <span className="text-gradient">Safer</span>?
            </h2>
            <p style={{ color: '#5a5a72', marginBottom: '32px', maxWidth: '420px', marginInline: 'auto', fontSize: 'clamp(0.78rem, 1.8vw, 1rem)', lineHeight: 1.7 }}>
              Join SafeBand today and help protect children at festivals across India.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px' }}>
              <Link to="/register" className="btn-primary no-underline" style={{ padding: '14px 28px', fontSize: 'clamp(0.85rem, 2vw, 1rem)' }}>
                Register as Volunteer
              </Link>
              <Link to="/register" className="btn-secondary no-underline" style={{ padding: '14px 28px', fontSize: 'clamp(0.85rem, 2vw, 1rem)' }}>
                Register as Business
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
