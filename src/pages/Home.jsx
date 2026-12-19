import ProjectLogo from '../components/ProjectLogo';
import { Link } from 'react-router-dom';
import RobotMascot from '../components/RobotMascot';
import GitHubActivity from '../components/GitHubActivity';
import { useSiteContent } from '../SiteContentContext';
import { useSEO } from '../hooks/useSEO';

export default function Home() {
  const { content } = useSiteContent();
  const p = content.profile || {}, h = content.homepage || {};
  useSEO({title:content.seo?.title || `${p.name || 'Sadab'} — Developer Portfolio`, description:content.seo?.description || p.tagline || 'Developer portfolio and interactive lab.', path:'/'});
  const featured = (content.projects || []).filter(x => x.featured).slice(0,3);
  return <div className="page portfolio-home"><div className="container">
    <section className="hero-grid portfolio-hero">
      <div><span className="eyebrow">{h.eyebrow || p.location || 'Developer portfolio'}</span>
      <h1 className="hero-title">{h.headline || `Hello, I’m ${p.name?.split(' ')[0] || 'Sadab'}.`}<br/><span className="accent">{h.subheadline || 'I build digital experiences.'}</span></h1>
      <p className="hero-sub">{content.copy?.homeIntro||p.tagline||'Student developer building practical software and interactive learning tools.'}</p>
      <div className="btn-row"><Link to="/projects" className="btn btn-primary">{h.primaryCta || 'Explore projects'} →</Link><Link to="/simulations" className="btn btn-ghost">{h.secondaryCta || 'Explore simulations'} →</Link></div></div>
      <RobotMascot/>
    </section>
    {content.copy?.quote&&<blockquote className="portfolio-quote">{content.copy.quote}</blockquote>}
    {h.showAnnouncement && h.announcement && <div className="announcement-bar"><span className="pulse-dot"/>{h.announcement}</div>}
    <section className="section"><div className="section-head"><div><span className="eyebrow">Selected work</span><h2 className="section-title">Featured projects</h2></div><Link className="mono-label" to="/projects">All projects →</Link></div>
    {featured.length ? <div className="grid-cards">{featured.map(p => <a className="card project-card" key={p.id || p.title} href={p.link && p.link !== '#' ? p.link : '/projects'}><ProjectLogo item={p}/><h3>{p.title}</h3><p>{p.desc}</p></a>)}</div> : <p className="hero-sub">Explore the project archive for current builds.</p>}</section>
    <section className="section"><div className="section-head"><div><span className="eyebrow">Interactive learning</span><h2 className="section-title">Physics Lab</h2></div></div>
      <div className="status-card"><div><strong>Sadab Physics Lab</strong><p>Run interactive physics experiments and explore formulas directly in the lab.</p></div><Link to="/simulations" className="btn btn-ghost">Explore simulations →</Link></div></section>
    <section className="section"><div className="section-head"><h2 className="section-title">Currently</h2><Link className="mono-label" to="/now">See updates →</Link></div>
      <div className="status-card"><span className="pulse-dot"/><div><strong>{h.availability || 'Building, learning and experimenting.'}</strong><p>Explore the latest work and experiments.</p></div></div></section>
    <GitHubActivity username={p.githubUsername}/>
  </div></div>;
}
