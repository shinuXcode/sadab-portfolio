import { useState, useRef, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { useTheme, THEMES } from "../ThemeContext";
import { useSiteContent } from "../SiteContentContext";

const links = [
  { to: "/about", label: "About", key: "about" },
  { to: "/projects", label: "Projects", key: "projects" },
  { to: "/simulations", label: "Simulations", key: "simulations" },
  { to: "/gallery", label: "Gallery", key: "gallery" },
  { to: "/now", label: "Now", key: "now" },
  { to: "/contact", label: "Contact", key: "contact" },
];

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const { content } = useSiteContent();
  const pages = content.settings?.features?.pages || {};
  const ui = content.settings?.features?.interface || {};
  const visibleLinks = links.filter(link => pages[link.key] !== false && !(link.key === 'gallery' && content.settings?.enableGallery === false));
  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const panelRef = useRef(null);
  useEffect(() => {
    function onClick(event) { if (panelRef.current && !panelRef.current.contains(event.target)) setOpen(false); }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);
  return <header className="navbar"><div className="navbar-inner">
    <NavLink to="/" className="logo" aria-label="Sadab.dev home"><span className="logo-dot"/>{content.settings?.siteName || "Sadab.dev"}</NavLink>
    <nav className="nav-links">{visibleLinks.map(link => <NavLink key={link.to} to={link.to} className={({isActive}) => "nav-link" + (isActive ? " active" : "")}>{link.label}</NavLink>)}</nav>
    <div className="nav-right">{ui.themeSwitcher !== false && <div className="theme-switcher" ref={panelRef}>
      <button className="theme-btn" onClick={() => setOpen(value => !value)} aria-label="Switch theme" aria-expanded={open}><span className="theme-swatch"/>Theme</button>
      {open && <div className="theme-panel"><button className="theme-opt" onClick={() => {setTheme("system");setOpen(false)}}>System {theme === "system" ? "✓" : ""}</button>{THEMES.map(item => <button key={item.id} className={"theme-opt" + (theme === item.id ? " active" : "")} onClick={() => {setTheme(item.id);setOpen(false)}}><span className="dot" style={{background:item.dot}}/>{item.label}</button>)}</div>}
    </div>}
    <button className="theme-btn mobile-toggle" onClick={() => setMobileOpen(value => !value)} aria-label="Toggle menu" aria-expanded={mobileOpen}>{mobileOpen ? "×" : "☰"}</button></div>
  </div>
    {mobileOpen && <nav className="nav-links mobile-nav">{visibleLinks.map(link => <NavLink key={link.to} to={link.to} onClick={() => setMobileOpen(false)} className={({isActive}) => "nav-link" + (isActive ? " active" : "")}>{link.label}</NavLink>)}</nav>}
  </header>;
}
