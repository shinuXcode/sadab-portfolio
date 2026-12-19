import ProjectLogo, { mediaSource } from '../components/ProjectLogo';
import { useState } from 'react';
import { useSiteContent } from '../SiteContentContext';
import { useSEO } from '../hooks/useSEO';
import { isFeatureOn } from '../utils/features';
export default function Simulations() {
  const { content } = useSiteContent();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');
  const [active, setActive] = useState(null);
  const copy = content.copy || {};
  const items = (content.lab || []).filter(item => item.type === 'simulation' && item.visible !== false);
  const tags = ['All', ...new Set(items.flatMap(item => item.tags || []))];
  useSEO({ title: 'Simulations — Sadab.dev', description: 'Interactive physics simulations and learning experiments by Sadab.', path: '/simulations' });
  const visible = items.filter(item => (filter === 'All' || (item.tags || []).includes(filter)) && [item.title, item.desc, ...(item.tags || [])].join(' ').toLowerCase().includes(query.toLowerCase()));
  const canPreview = active && isFeatureOn(content, 'simulations', 'preview') && active.showPreview !== false;
  return <div className="page"><div className="container"><span className="eyebrow">INTERACTIVE WORKSPACE</span><h1 className="hero-title">{copy.simulationsTitle || 'Simulations.'}</h1><p className="hero-sub">{copy.simulationsIntro || 'Explore interactive experiments, adjust variables and compare model behaviour.'}</p>
    <div className="project-search"><input aria-label="Search simulations" placeholder="Search simulations…" value={query} onChange={event => setQuery(event.target.value)}/></div><div className="filter-row">{tags.map(tag => <button key={tag} className={'filter-btn ' + (filter === tag ? 'active' : '')} onClick={() => setFilter(tag)}>{tag}</button>)}</div>
    {active ? <section className="section simulation-stage"><div className="section-head"><div><span className="eyebrow">SIMULATION / PREVIEW</span><h2>{active.title}</h2></div><button className="btn btn-ghost" onClick={() => setActive(null)}>Back to simulations</button></div>
      {canPreview && <iframe title={active.title} src={active.link} className="simulation-frame" loading="eager" allowFullScreen/>}
      {isFeatureOn(content, 'simulations', 'fullScreenButton') && active.showFullScreenButton !== false && active.link && <a className="btn btn-ghost" href={active.link} target="_blank" rel="noreferrer">Open full screen ↗</a>}
      {!canPreview && <p className="admin-help">Preview is disabled. Use the full-screen link or enable previews in Control Room → Feature controls.</p>}
    </section> : <div className="grid-cards">{visible.map(item => <article className="card project-card" key={item.id || item.title}>{(item.coverImage || item.coverSvgCode) && <img className="project-cover" src={mediaSource({ image: item.coverImage, svgCode: item.coverSvgCode, driveFileId: item.coverDriveFileId })} alt={item.coverImageAlt || item.title || "Simulation cover"} loading="lazy" decoding="async"/>}<ProjectLogo item={item} className="project-logo-large"/><h2>{item.title}</h2><p>{item.desc}</p><div className="tag-row">{(item.tags || []).map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>{item.status && <span className="project-status">{item.status}</span>}
      {isFeatureOn(content, 'simulations', 'launchButton') && item.showLaunchButton !== false && <button className="btn btn-primary" onClick={() => setActive(item)}>Preview simulation →</button>}
      {isFeatureOn(content, 'simulations', 'fullScreenButton') && item.showFullScreenButton !== false && item.link && <a className="btn btn-ghost" href={item.link} target="_blank" rel="noreferrer">Open full screen ↗</a>}
    </article>)}</div>}{!active && !visible.length && <p>No matching simulations.</p>}
  </div></div>;
}
