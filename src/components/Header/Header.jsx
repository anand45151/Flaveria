import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Header.css';

const NAV_LINKS = [
  { label: 'Home',    id: 'home'    },
  { label: 'Menu',    id: 'menu'    },
  { label: 'About',   id: 'about'   },
  { label: 'Gallery', id: 'gallery' },
  { label: 'Contact', id: 'contact' },
];

const Header = () => {
  const navigate  = useNavigate();
  const location  = useLocation();
  const { user, logout } = useAuth();
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);
  const [activeNav, setActiveNav] = useState('home');
  const isAuthPage = location.pathname !== '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      if (isAuthPage) return;
      // Highlight active section
      const ids = ['home','menu','about','gallery','reserve','contact'];
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveNav(ids[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isAuthPage]);

  const scrollTo = (id) => {
    setMenuOpen(false);
    if (isAuthPage) { navigate('/'); return; }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="header-inner">

          {/* ── Logo ── */}
          <button className="logo-btn" onClick={() => navigate('/')} aria-label="FlavourHub Home">
            <span className="logo-icon">🍽️</span>
            <span className="logo-text">Flavour<span className="logo-accent">Hub</span></span>
          </button>

          {/* ── Centre Nav Pill ── */}
          <nav className="nav-pill" aria-label="Main navigation">
            {NAV_LINKS.map(({ label, id }) => (
              <button
                key={id}
                className={`nav-pill-link ${activeNav === id ? 'nav-pill-active' : ''}`}
                onClick={() => { scrollTo(id); setActiveNav(id); }}
              >
                {label}
              </button>
            ))}
            <button
              className="nav-pill-link nav-reserve-pill"
              onClick={() => scrollTo('reserve')}
            >
              🪑 Reserve
            </button>
          </nav>

          {/* ── Auth actions ── */}
          <div className="header-actions">
            {user ? (
              <div className="header-user-actions">
                <Link to="/profile" className="hdr-profile-btn">
                  <span className="user-icon">👤</span> {user.name.split(' ')[0]}
                </Link>
                <button onClick={logout} className="hdr-logout-btn">Logout</button>
              </div>
            ) : (
              <>
                <Link to="/login"    className="hdr-login">Login</Link>
                <Link to="/register" className="hdr-signup">Sign Up</Link>
              </>
            )}
          </div>

          {/* ── Hamburger ── */}
          <button
            className={`hamburger ${menuOpen ? 'ham-open' : ''}`}
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span /><span /><span />
          </button>
        </div>

      </header>

      {/* ── Mobile Drawer ── */}
      {menuOpen && (
        <div className="mobile-drawer" role="dialog" aria-modal="true">
          <div className="mobile-drawer-header">
            <span className="logo-text" style={{color:'#E23744',fontFamily:"'Playfair Display',serif",fontSize:'1.3rem',fontWeight:800}}>
              🍽️ FlavourHub
            </span>
            <button className="drawer-close" onClick={() => setMenuOpen(false)}>✕</button>
          </div>
          <nav className="mobile-nav">
            {[...NAV_LINKS, { label:'📋 Reserve Table', id:'reserve' }].map(({ label, id }) => (
              <button key={id} className="mob-link" onClick={() => scrollTo(id)}>{label}</button>
            ))}
          </nav>
          <div className="mobile-auth">
            {user ? (
              <div className="mobile-user-actions">
                <Link to="/profile" className="mob-link" onClick={() => setMenuOpen(false)}>My Profile</Link>
                <button onClick={() => { logout(); setMenuOpen(false); }} className="mob-logout-btn">Logout</button>
              </div>
            ) : (
              <>
                <Link to="/login"    className="hdr-login"  onClick={() => setMenuOpen(false)}>Login</Link>
                <Link to="/register" className="hdr-signup" onClick={() => setMenuOpen(false)}>Sign Up</Link>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Header;