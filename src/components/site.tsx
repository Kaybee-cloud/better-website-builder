import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Leaf, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return (
    <header className="site-header">
      <Link to="/" className="brand" aria-label="WasteWise home">
        <span className="brand-icon">
          <Leaf size={22} />
        </span>
        Waste<span className="brand-light">Wise</span>
        <span className="brand-dot">.</span>
      </Link>
      <nav
        className={open ? "main-nav is-open" : "main-nav"}
        aria-label="Main navigation"
        onClick={() => setOpen(false)}
      >
        <Link to="/" activeOptions={{ exact: true }}>
          Home
        </Link>
        <Link to="/learn">Learning paths</Link>
        <Link to="/resources">Resources</Link>
        <Link to="/about">About</Link>
      </nav>
      <Link to="/assessment" className="button small header-cta">
        Find my level <ArrowUpRight size={16} />
      </Link>
      {ready && (
        <button
          className="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      )}
    </header>
  );
}
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <Link to="/" className="brand">
          <Leaf size={22} /> WasteWise<span className="brand-dot">.</span>
        </Link>
        <p>Less waste. More possibility.</p>
      </div>
      <div className="footer-links">
        <Link to="/about">About the project</Link>
        <Link to="/resources">Resources</Link>
        <Link to="/questions">
          Question studio <ArrowUpRight size={13} />
        </Link>
      </div>
      <span className="footer-note">Made for a more mindful tomorrow.</span>
    </footer>
  );
}
