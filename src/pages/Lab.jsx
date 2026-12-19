import ProjectLogo, { mediaSource } from '../components/ProjectLogo';
import { useState } from 'react';
import { useSiteContent } from '../SiteContentContext';
import { useSEO } from '../hooks/useSEO';
import { isFeatureOn } from '../utils/features';

function driveImage(item) { return mediaSource(item); }

export default function Lab({ archiveOnly = false }) {
  const { content } = useSiteContent();
  const [experiment, setExperiment] = useState('physics-lab');
  const [filter, setFilter] = useState('All');
  const [lightbox, setLightbox] = useState(null);
  const copy = content.copy || {};
  const simulations = (content.lab || []).filter(item => item.type === 'simulation' && item.visible !== false);
  const selectedSimulation = simulations.find(item => item.id === experiment) || simulations[0] || null;
  useSEO({ title: 'Sadab Physics Lab — Sadab.dev', description: 'Interactive physics experiments by Sadab: 3D rolling motion, friction, torque and mechanics.', path: '/projects' });
  const items = (content.lab || []).filter(item => item.type !== 'simulation' && item.visible !== false);
  const gallery = Array.isArray(content.labGallery) ? content.labGallery.filter(item => item.visible !== false) : [];
  const filters = ['All', ...new Set(items.flatMap(item => item.tags || []))];
  const showWorkspace = isFeatureOn(content, 'home', 'physicsLab') && isFeatureOn(content, 'simulations', 'preview');
  const visible = filter === 'All' ? items : items.filter(item => (item.tags || []).includes(filter));

  return <div className="page"><div className="container">
    {!archiveOnly && <><span className="eyebrow">LAB / EXPERIMENTS</span>
      <h1 className="hero-title">{copy.labTitle || 'The experimental lab.'}</h1>
      <p className="hero-sub">{copy.labIntro || 'Interactive physics, prototypes and ideas in progress. Explore the experiments or browse the project archive.'}</p>
      <div className="filter-row">{filters.map(tag => <button key={tag} className={`filter-btn ${filter === tag ? 'active' : ''}`} onClick={() => setFilter(tag)}>{tag}</button>)}</div>
    </>}

    {!archiveOnly && showWorkspace && selectedSimulation && <section className="section lab-workspace" aria-label="Interactive physics simulations">
      <div className="section-head"><div><span className="eyebrow">INTERACTIVE WORKSPACE</span><h2 className="section-title">{copy.labWorkspaceTitle || 'Physics Lab'}</h2></div></div>
      <p className="hero-sub">{copy.labWorkspaceIntro || 'Explore motion, forces and formulas directly in the lab. Choose an experiment to begin.'}</p>
      <div className="lab-tabs" role="group" aria-label="Choose experiment">{simulations.map(item =>
        <button key={item.id || item.link} type="button" className={(selectedSimulation.id === item.id ? 'lab-tab selected' : 'lab-tab')} aria-pressed={selectedSimulation.id === item.id} onClick={() => setExperiment(item.id)}>{item.title}</button>
      )}</div>
      <div className="lab-frame-wrap">
        <div className="lab-frame-head"><strong>{selectedSimulation.title}</strong>
          {isFeatureOn(content, 'simulations', 'fullScreenButton') && selectedSimulation.showFullScreenButton !== false && selectedSimulation.link && <a href={selectedSimulation.link} target="_blank" rel="noreferrer">Open full screen ↗</a>}
        </div>
        {selectedSimulation.showPreview !== false ? <iframe key={selectedSimulation.id} title={selectedSimulation.title} src={selectedSimulation.link} loading="eager" className="lab-frame" allowFullScreen/> : <div className="card"><p>Embedded preview is disabled for this experiment. Use the full-screen link above.</p></div>}
      </div>
    </section>}
    {archiveOnly && <h2 className="section-title">Lab archive</h2>}
    {archiveOnly && <div className="filter-row">{filters.map(tag => <button key={tag} className={'filter-btn ' + (filter === tag ? 'active' : '')} onClick={() => setFilter(tag)}>{tag}</button>)}</div>}
    {visible.length ? <div className="grid-cards lab-grid">{visible.map((item, index) => <article className="card lab-card" key={item.id || item.title || index}>
      <div className="lab-status">{item.status || 'IN PROGRESS'}</div>
      {(item.coverImage || item.coverSvgCode) && <img className="project-cover" src={mediaSource({ image: item.coverImage, svgCode: item.coverSvgCode, driveFileId: item.coverDriveFileId })} alt={item.coverImageAlt || item.title || 'Experiment cover'} loading="lazy" decoding="async"/>}
      <ProjectLogo item={item}/><h3>{item.title}</h3><p>{item.desc}</p>
      <div className="tag-row">{(item.tags || []).map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
      {item.link && item.link !== '#' && item.showLiveButton !== false && <a className="btn btn-ghost lab-link" href={item.link} target="_blank" rel="noreferrer">Open experiment ↗</a>}
    </article>)}</div> : <div className="empty-state"><h3>The lab archive is empty.</h3><p>Add an experiment from Control Room → Experiments &amp; simulations.</p></div>}

    {gallery.length > 0 && <section className="section lab-gallery-section">
      <div className="section-head"><div><span className="eyebrow">VISUAL LOG</span><h2 className="section-title">Lab gallery</h2></div><span className="mono-label">// CMS media</span></div>
      <p className="hero-sub gallery-intro">Screenshots, builds and experiments published from the Control Room.</p>
      <div className="gallery-grid">{gallery.map((item, index) => {
        const src = driveImage(item);
        return <button className="gallery-card" key={item.id || item.driveFileId || index} onClick={() => setLightbox(item)} aria-label={`Open ${item.title || 'gallery image'}`}>
          <div style={{ aspectRatio: `${Number(item.frameWidth) || 16} / ${Number(item.frameHeight) || 9}`, overflow: 'hidden', width: '100%' }}><img src={src} alt={item.alt || item.title || 'Lab image'} loading="lazy" decoding="async" style={{ width: '100%', height: '100%', display: 'block', objectFit: item.fit || 'cover', objectPosition: item.position || '50% 50%' }}/></div>
          <span className="gallery-overlay"><strong>{item.title || 'Untitled experiment'}</strong>{item.caption && <small>{item.caption}</small>}</span>
        </button>;
      })}</div>
    </section>}
  </div>
  {lightbox && <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setLightbox(null)}><div className="lightbox-inner" onClick={event => event.stopPropagation()}><button className="lightbox-close" onClick={() => setLightbox(null)} aria-label="Close">×</button><img src={driveImage(lightbox)} alt={lightbox.alt || lightbox.title || 'Lab image'} style={{ objectFit: lightbox.fit || 'cover', objectPosition: lightbox.position || '50% 50%' }}/><div className="lightbox-caption"><strong>{lightbox.title}</strong>{lightbox.caption && <p>{lightbox.caption}</p>}</div></div></div>}
  </div>;
}
