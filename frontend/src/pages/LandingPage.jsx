import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, BellRing, ShieldCheck, TicketCheck, Cloud } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="landing">
      <nav className="landing-nav"><Link className="landing-brand" to="/"><span className="brand-mark"><Cloud size={21} /></span>CloudDesk</Link><div><Link className="button ghost" to="/login">Login</Link><Link className="button primary" to="/register">Get Started</Link></div></nav>
      <section className="hero-section">
        <div className="hero-copy"><span className="eyebrow">IT SERVICE MANAGEMENT</span><h1>Resolve incidents.<br /><span>Keep work moving.</span></h1><p>CloudDesk gives your team one clear place to report, prioritize and resolve technical incidents.</p><div className="hero-actions"><Link className="button primary large" to="/register">Get Started <ArrowRight size={18} /></Link><Link className="button outline large" to="/login">Sign in</Link></div></div>
        <div className="dashboard-preview" aria-label="Illustrative dashboard preview">
          <div className="preview-sidebar"><div className="preview-logo" /><span /><span /><span /><span /></div>
          <div className="preview-content"><div className="preview-header" /><div className="preview-stats"><i /><i /><i /><i /></div><div className="preview-grid"><div className="preview-chart"><b /><em /><em /><em /></div><div className="preview-list"><b /><em /><em /><em /></div></div></div>
        </div>
      </section>
      <section className="features-section"><span className="eyebrow">CORE FEATURES</span><h2>Everything needed to manage IT incidents</h2><div className="features-grid">
        {[{ icon: TicketCheck, title: 'Clear tracking', text: 'Create and monitor every incident with searchable records.' }, { icon: BarChart3, title: 'Useful insights', text: 'See status and priority trends from real incident data.' }, { icon: BellRing, title: 'Fast prioritization', text: 'Separate routine requests from critical service issues.' }, { icon: ShieldCheck, title: 'Secure by design', text: 'Protected accounts and user-specific incident access.' }].map(({ icon: Icon, title, text }) => <article key={title}><div className="feature-icon"><Icon size={22} /></div><h3>{title}</h3><p>{text}</p></article>)}
      </div></section>
      <section className="cta-section"><div><span className="eyebrow">GET STARTED</span><h2>Bring clarity to incident management.</h2></div><Link className="button primary large" to="/register">Create your account <ArrowRight size={18} /></Link></section>
      <footer className="landing-footer"><span><Cloud size={18} /> CloudDesk</span><span>IT Incident and Service Request Management</span></footer>
    </div>
  );
}
