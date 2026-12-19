import ProjectLogo, { mediaSource } from '../components/ProjectLogo';
import Lab from './Lab';
import { useMemo, useState } from 'react';
import { useSiteContent } from '../SiteContentContext';
import { useSEO } from '../hooks/useSEO';
import { isFeatureOn } from '../utils/features';
export default function Projects() {
  const { content } = useSiteContent();
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const copy = content.copy || {};
  const items = (content.projects || []).filter(item => item.visible !== false);
  const filters = ['All', ...new Set(items.flatMap(item => item.tags || []))];
  useSEO({ title: 'Projects — Sadab.dev', description: content.seo?.description || 'Projects and product experiments built by Sadab.', path: '/projects' });
  const visible = useMemo(() => items.filter(item => (filter === 'All' || (item.tags || []).includes(filter)) && (`${item.title} ${item.desc} ${(item.tags || []).join(' ')}`).toLowerCase().includes(query.toLowerCase())), [items, filter, query]);
  const flags = content.settings?.features?.projects || {};
  return <div className="page"><div className="container"><span className="eyebrow">PROJECT ARCHIVE</span><h1 className="hero-title">{copy.projectsTitle || 'Projects and products.'}</h1><p className="hero-sub">{copy.projectsDescription || 'A collection of active builds, prototypes and experiments. Status labels describe each project’s current stage.'}</p>
    <div className="project-search"><input aria-label="Search projects" placeholder="Search projects…" value={query} onChange={event => setQuery(event.target.value)}/></div><div className="filter-row">{filters.map(tag => <button key={tag} className={`filter-btn ${filter === tag ? 'active' : ''}`} onClick={() => setFilter(tag)}>{tag}</button>)}</div>
    {visible.length ? <div className="grid-cards">{visible.map(item => <article key={item.id || item.title} className="card project-card">
      {(item.coverImage || item.coverSvgCode) && <img className="project-cover" src={mediaSource({ image: item.coverImage, svgCode: item.coverSvgCode, driveFileId: item.coverDriveFileId })} alt={item.coverImageAlt || item.title || "Project cover"} loading="lazy" decoding="async"/>}<ProjectLogo item={item} className="project-logo-large"/><h2>{item.title}</h2><p>{item.desc}</p><div className="tag-row">{(item.tags || []).map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
      {flags.status !== false && item.status && <span className="project-status">{item.status}</span>}
      {isFeatureOn(content, 'projects', 'featureLists') && item.showFeatures !== false && item.features?.length > 0 && <details><summary>Key features</summary><ul>{item.features.map((feature, index) => <li key={index}>{feature}</li>)}</ul></details>}
      {isFeatureOn(content, 'projects', 'problemSolution') && item.showProblemSolution !== false && <>{item.problem && <details><summary>Problem</summary><p>{item.problem}</p></details>}{item.solution && <details><summary>Approach</summary><p>{item.solution}</p></details>}</>}
      <div className="btn-row project-actions">{isFeatureOn(content, 'projects', 'liveDemoButton') && item.showLiveButton !== false && item.link && item.link !== '#' && <a className="btn btn-ghost" href={item.link} target={item.link.startsWith('/') ? '_self' : '_blank'} rel="noreferrer">Live demo ↗</a>}{isFeatureOn(content, 'projects', 'githubButton') && item.showGithubButton !== false && item.github && <a className="btn btn-ghost" href={item.github} target="_blank" rel="noreferrer">Source ↗</a>}</div>
    </article>)}</div> : <div className="empty-state"><h3>No matching projects</h3><p>Change the search term or category.</p></div>}
    <Lab archiveOnly/>
  </div></div>;
}
