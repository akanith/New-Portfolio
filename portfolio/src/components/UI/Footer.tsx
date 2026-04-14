import { Github, Linkedin, Mail, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="responsive-flex" style={{ 
      padding: 'clamp(3rem, 10vw, 6rem) clamp(1.5rem, 5vw, 6rem) 4rem', 
      borderTop: '1px solid var(--border)', 
      background: 'rgba(5,5,5,0.4)',
      backdropFilter: 'blur(10px)',
      alignItems: 'stretch'
    }}>
      <div className="responsive-grid-1" style={{ gap: '4rem', marginBottom: '4rem' }}>
        {/* Brand Section */}
        <div>
          <h2 className="syne" style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1.2rem' }}>
            A.K. <span className="grad-text">ANITH</span>
          </h2>
          <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.8, maxWidth: '280px' }}>
            Designing and building high-performance ML systems that solve real-world problems.
          </p>
        </div>

        {/* Links Grid - Secondary responsive handling */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '3rem' }}>
          {/* Quick Links */}
          <div>
            <h4 style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1.5rem', opacity: 0.8 }}>Navigation</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <li><a href="#hero" style={{ color: 'rgba(255,255,255,0.5)', textDecoration: 'none', fontSize: '0.9rem' }}>Hero</a></li>
              <li><a href="#projects" style={{ color: 'rgba(255,255,255,0.5)', textDecoration: 'none', fontSize: '0.9rem' }}>Projects</a></li>
              <li><a href="#expertise" style={{ color: 'rgba(255,255,255,0.5)', textDecoration: 'none', fontSize: '0.9rem' }}>Expertise</a></li>
              <li><a href="#skills" style={{ color: 'rgba(255,255,255,0.5)', textDecoration: 'none', fontSize: '0.9rem' }}>Skills</a></li>
            </ul>
          </div>

          {/* Contact Links */}
          <div>
            <h4 style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1.5rem', opacity: 0.8 }}>Contact</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <li><a href="mailto:akanith1105@gmail.com" style={{ color: 'rgba(255,255,255,0.5)', textDecoration: 'none', fontSize: '0.9rem' }}>Email</a></li>
              <li><a href="https://www.linkedin.com/in/a-k-anith-734b1b256" style={{ color: 'rgba(255,255,255,0.5)', textDecoration: 'none', fontSize: '0.9rem' }}>LinkedIn</a></li>
              <li><a href="https://github.com/akanith" style={{ color: 'rgba(255,255,255,0.5)', textDecoration: 'none', fontSize: '0.9rem' }}>GitHub</a></li>
            </ul>
          </div>
        </div>

        {/* Status */}
        <div style={{ textAlign: 'left' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.4rem 0.8rem', background: 'rgba(34, 197, 94, 0.1)', borderRadius: '2rem', border: '1px solid rgba(34, 197, 94, 0.2)', marginBottom: '1.5rem' }}>
            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22c55e' }} />
            <span style={{ fontSize: '0.65rem', fontWeight: 700, color: '#22c55e', textTransform: 'uppercase' }}>Hiring Open</span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)' }}>
            Based in India. <br />Available for global opportunities.
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mobile-stack" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '2.5rem', borderTop: '1px solid var(--border)', gap: '1.5rem' }}>
        <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)' }}>
          © 2026 A.K. Anith. Built with precision and <Heart size={10} fill="currentColor" style={{ verticalAlign: 'middle' }} />
        </p>
        
        <div className="mobile-stack" style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          <span style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.2)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Next.js + Three.js + Framer Motion</span>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <a href="https://github.com/akanith" style={{ color: 'rgba(255,255,255,0.3)' }}><Github size={18} /></a>
            <a href="https://www.linkedin.com/in/a-k-anith-734b1b256" style={{ color: 'rgba(255,255,255,0.3)' }}><Linkedin size={18} /></a>
            <a href="mailto:akanith1105@gmail.com" style={{ color: 'rgba(255,255,255,0.3)' }}><Mail size={18} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
