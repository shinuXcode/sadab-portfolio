import ProjectLogo from '../components/ProjectLogo';
import { useState } from 'react';
import { useSiteContent } from '../SiteContentContext';
import { useSEO } from '../hooks/useSEO';
import { isFeatureOn } from '../utils/features';

function driveImage(item) {
  if (item.driveFileId) return `/api/gallery/image?fileId=${encodeURIComponent(item.driveFileId)}`;
  return item.imageUrl || '';
}

export default function Lab({archiveOnly=false}) {
  const { content } = useSiteContent();
  const [experiment, setExperiment] = useState('rotation');
  const [filter, setFilter] = useState('All');
  const [lightbox, setLightbox] = useState(null);
  useSEO({ title: 'Projects & experiments — Sadab.dev', description: 'Interactive physics experiments by Mohammad Sadab: 3D rolling motion, friction, torque and JEE mechanics.', path: '/projects' });
  const items = (content.lab || []).filter(x => x.type !== 'simulation' && x.visible !== false);
  const gallery = Array.isArray(content.labGallery) ? content.labGallery : [];
  const filters = ['All', ...new Set(items.flatMap((x) => x.tags || []))];
  const showWorkspace = isFeatureOn(content, 'home', 'physicsLab');
  const visible = filter === 'All' ? items : items.filter((x) => (x.tags || []).includes(filter));

  return <div className="page"><div className="container">
    {!archiveOnly && <><span className="eyebrow">Lab / experiments</span>
    <h1 className="hero-title" style={{ fontSize: 'clamp(2rem, 4.5vw, 3.2rem)' }}>The experimental lab.</h1>
    <p className="hero-sub">Interactive physics, prototypes and ideas in progress. Explore the experiments or browse the project archive.</p>
    <div className="filter-row">{filters.map((f) => <button key={f} className={`filter-btn ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>{f}</button>)}</div>
    </>}
    {!archiveOnly && showWorkspace && <section className="section lab-workspace" aria-label="Interactive physics simulations">
      <div className="section-head"><div><span className="eyebrow">Interactive workspace</span><h2 className="section-title">Physics Lab</h2></div></div>
      <p className="hero-sub">Explore motion, forces and formulas directly in the lab. Choose an experiment to begin.</p>
      <div className="lab-tabs" role="group" aria-label="Choose experiment">
        {[['rotation','Rolling motion'],['physics-topics','Formula explorer'],['mechanics','Mechanics']].map(([id,label]) =>
          <button key={id} type="button" className={experiment === id ? 'lab-tab selected' : 'lab-tab'} aria-pressed={experiment === id} onClick={() => setExperiment(id)}>{label}</button>)}
      </div>
      <div className="lab-frame-wrap">
        <div className="lab-frame-head"><strong>{experiment === 'rotation' ? 'Rolling motion & rotational mechanics' : experiment === 'mechanics' ? 'Mechanics experiments' : 'Physics formula explorer'}</strong>
          <a href={'/lab/' + experiment + '.html'} target="_blank" rel="noreferrer">Open full screen ↗</a></div>
        <iframe key={experiment} title="Interactive physics experiment" src={'/lab/' + experiment + '.html'} loading="lazy" className="lab-frame" />
      </div>
    </section>}
    {archiveOnly && <h2 className="section-title">Lab archive</h2>}
    {archiveOnly && <div className="filter-row">{filters.map(f=><button key={f} className={'filter-btn '+(filter===f?'active':'')} onClick={()=>setFilter(f)}>{f}</button>)}</div>}
    {visible.length ? <div className="grid-cards lab-grid">{visible.map((item, i) => <article className="card lab-card" key={item.id || item.title || i}>
      <div className="lab-status">{item.status || 'IN PROGRESS'}</div><ProjectLogo item={item}/>
      <h3>{item.title}</h3><p>{item.desc}</p>
      <div className="tag-row">{(item.tags || []).map((t) => <span className="tag" key={t}>{t}</span>)}</div>
      {item.link && item.link !== '#' && item.showLiveButton !== false && <a className="btn btn-ghost lab-link" href={item.link} target="_blank" rel="noreferrer">Open experiment ↗</a>}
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
  {lightbox && <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setLightbox(null)}><div className="lightbox-inner" onClick={e => e.stopPropagation()}><button className="lightbox-close" onClick={() => setLightbox(null)} aria-label="Close">×</button><img src={driveImage(lightbox)} alt={lightbox.alt || lightbox.title || 'Lab image'} style={{ objectFit: lightbox.fit || 'cover', objectPosition: lightbox.position || '50% 50%' }} /><div className="lightbox-caption"><strong>{lightbox.title}</strong>{lightbox.caption && <p>{lightbox.caption}</p>}</div></div></div>}
  </div>;
}
