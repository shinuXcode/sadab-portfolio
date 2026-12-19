import { useState } from 'react';
import { useSiteContent } from '../SiteContentContext';
import { useSEO } from '../hooks/useSEO';

function driveImage(item) {
  if (item.driveFileId) return `/api/gallery/image?fileId=${encodeURIComponent(item.driveFileId)}`;
  return item.imageUrl || '';
}

export default function Lab() {
  const { content } = useSiteContent();
  const [experiment, setExperiment] = useState('crtm');
  const [filter, setFilter] = useState('All');
  const [lightbox, setLightbox] = useState(null);
  useSEO({ title: 'Lab — Sadab.dev', description: 'Interactive physics experiments by Mohammad Sadab: 3D rolling motion, friction, torque and JEE mechanics.', path: '/lab' });
  const items = content.lab || [];
  const gallery = Array.isArray(content.labGallery) ? content.labGallery : [];
  const filters = ['All', ...new Set(items.flatMap((x) => x.tags || []))];
  const visible = filter === 'All' ? items : items.filter((x) => (x.tags || []).includes(filter));

  return <div className="page"><div className="container">
    <span className="eyebrow">Lab / experiments</span>
    <h1 className="hero-title" style={{ fontSize: 'clamp(2rem, 4.5vw, 3.2rem)' }}>The experimental lab.</h1>
    <p className="hero-sub">Interactive physics, prototypes and ideas in progress. Explore the experiments or browse the project archive.</p>
    <div className="card lab-hub" style={{ padding: 16 }}>
    <a className="btn btn-primary" href="/lab/crtm.html">Open Sadab Physics 3D →</a>
    <details>
      <summary style={{ cursor: 'pointer', padding: '20px', listStyle: 'none' }}>
        <span className="eyebrow">Interactive workspace</span>
        <h2 className="section-title">Sadab Physics Lab</h2>
        <p className="hero-sub">Explore 3D simulations, mechanics experiments and formula calculators.</p>
        <strong>Tap to explore all experiments ↓</strong>
      </summary>
      <div style={{ padding: '0 20px 20px' }}>
    <div className="filter-row">{filters.map((f) => <button key={f} className={`filter-btn ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>{f}</button>)}</div>
    <section className="section lab-workspace" aria-label="Interactive physics simulations">
      <div className="section-head"><div><span className="eyebrow">Interactive workspace</span><h2 className="section-title">Physics Lab</h2></div></div>
      <p className="hero-sub">Explore motion, forces and formulas directly in the lab. Choose an experiment to begin.</p>
      <div className="lab-tabs" role="group" aria-label="Choose experiment">
        {[['crtm','Sadab Physics · 3D'],['rotation','Rolling motion'],['physics-topics','Formula explorer'],['mechanics','Mechanics']].map(([id,label]) =>
          <button key={id} type="button" className={experiment === id ? 'lab-tab selected' : 'lab-tab'} aria-pressed={experiment === id} onClick={() => setExperiment(id)}>{label}</button>)}
      </div>
      <div className="lab-frame-wrap">
        <div className="lab-frame-head"><strong>{experiment === 'crtm' ? 'Sadab Physics · 3D simulation' : experiment === 'rotation' ? 'Rolling motion & rotational mechanics' : experiment === 'mechanics' ? 'Mechanics experiments' : 'Physics formula explorer'}</strong>
          <a href={'/lab/' + experiment + '.html'} target="_blank" rel="noreferrer">Open full screen ↗</a></div>
        <div className="lab-launch" style={{ padding: '24px', display: 'grid', gap: '12px' }}>
          <p>Launch the interactive simulation in its own page. All controls, calculations and animations are available there.</p>
          <a className="btn btn-primary" href={'/lab/' + experiment + '.html'}>Launch experiment →</a>
        </div>
      </div>
    </section>
    {visible.length ? <div className="grid-cards lab-grid">{visible.map((item, i) => <article className="card lab-card" key={item.id || item.title || i}>
      <div className="lab-status">{item.status || 'IN PROGRESS'}</div>{item.imageUrl && <img className="lab-thumb" src={item.imageUrl} alt="" loading="lazy" decoding="async" />}
      <div className="card-icon">{item.icon || '🧪'}</div><h3>{item.title}</h3><p>{item.desc}</p>
      <div className="tag-row">{(item.tags || []).map((t) => <span className="tag" key={t}>{t}</span>)}</div>
      {item.link && item.link !== '#' && <a className="btn btn-ghost lab-link" href={item.link} target="_blank" rel="noreferrer">Open experiment ↗</a>}
    </article>)}</div> : <div className="empty-state"><div className="card-icon">🧪</div><h3>The lab is empty.</h3><p>Add unfinished projects from the private Control Room.</p></div>}

    {gallery.length > 0 && <section className="section lab-gallery-section">
      <div className="section-head"><div><span className="eyebrow">Visual log</span><h2 className="section-title">Lab gallery</h2></div><span className="mono-label">// drive hosted</span></div>
      <p className="hero-sub gallery-intro">Screenshots, builds and experiments pulled securely from your Google Drive.</p>
      <div className="gallery-grid">{gallery.filter(x => x.visible !== false).map((item, i) => {
        const src = driveImage(item);
        return <button className="gallery-card" key={item.id || item.driveFileId || i} onClick={() => setLightbox(item)} aria-label={`Open ${item.title || 'gallery image'}`}>
          <div style={{ aspectRatio: `${Number(item.frameWidth) || 16} / ${Number(item.frameHeight) || 9}`, overflow: 'hidden', width: '100%' }}>
            <img src={src} alt={item.alt || item.title || 'Lab image'} loading="lazy" decoding="async" style={{ width: '100%', height: '100%', display: 'block', objectFit: item.fit || 'cover', objectPosition: item.position || '50% 50%' }} />
          </div>
          <span className="gallery-overlay"><strong>{item.title || 'Untitled experiment'}</strong>{item.caption && <small>{item.caption}</small>}</span>
        </button>;
      })}</div>
    </section>}
      </div>
    </details>
    </div>
  </div>
  {lightbox && <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setLightbox(null)}><div className="lightbox-inner" onClick={e => e.stopPropagation()}><button className="lightbox-close" onClick={() => setLightbox(null)} aria-label="Close">×</button><img src={driveImage(lightbox)} alt={lightbox.alt || lightbox.title || 'Lab image'} style={{ objectFit: lightbox.fit || 'cover', objectPosition: lightbox.position || '50% 50%' }} /><div className="lightbox-caption"><strong>{lightbox.title}</strong>{lightbox.caption && <p>{lightbox.caption}</p>}</div></div></div>}
  </div>;
}
