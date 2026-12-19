import ProjectLogo from '../components/ProjectLogo';
import { useState } from 'react';
import { useSiteContent } from '../SiteContentContext';
import { useSEO } from '../hooks/useSEO';

const builtins=[
 {id:'physics',title:'Sadab Physics Lab',desc:'Interactive physics experiments, formulas and mechanics.',link:'/lab/crtm.html',tags:['Physics','JEE','CBSE'],featured:true},
 {id:'rotation',title:'Rolling motion',desc:'Rotational mechanics and rolling experiments.',link:'/lab/rotation.html',tags:['Physics','Mechanics']},
 {id:'topics',title:'Formula explorer',desc:'Explore physics topics and formulas.',link:'/lab/physics-topics.html',tags:['Physics','Formulas']},
 {id:'mechanics',title:'Mechanics',desc:'Interactive mechanics experiments.',link:'/lab/mechanics.html',tags:['Physics','Mechanics']}
];
export default function Simulations(){
 const {content}=useSiteContent();const [query,setQuery]=useState(''),[filter,setFilter]=useState('All'),[active,setActive]=useState(null);
 useSEO({title:'Simulations — Sadab.dev',description:'Interactive physics simulations and learning experiments.',path:'/simulations'});
 const custom=(content.lab||[]).filter(x=>x.type==='simulation');
 const items=[...builtins.filter(b=>!custom.some(c=>c.link===b.link)),...custom];const tags=['All',...new Set(items.flatMap(x=>x.tags||[]))];
 const visible=items.filter(x=>(filter==='All'||(x.tags||[]).includes(filter))&&[x.title,x.desc,...(x.tags||[])].join(' ').toLowerCase().includes(query.toLowerCase()));
 return <div className="page"><div className="container"><span className="eyebrow">Interactive workspace</span><h1 className="hero-title">Simulations.</h1><p className="hero-sub">{content.copy?.simulationsIntro||'Explore interactive experiments and physics learning tools.'}</p>
 <div className="project-search"><input aria-label="Search simulations" placeholder="Search simulations…" value={query} onChange={e=>setQuery(e.target.value)}/></div>
 <div className="filter-row">{tags.map(t=><button key={t} className={'filter-btn '+(filter===t?'active':'')} onClick={()=>setFilter(t)}>{t}</button>)}</div>
 {active?<section className="section"><div className="section-head"><h2>{active.title}</h2><button className="btn btn-ghost" onClick={()=>setActive(null)}>Back to simulations</button></div><iframe title={active.title} src={active.link} className="simulation-frame" onLoad={e=>{try{e.currentTarget.contentWindow.dispatchEvent(new Event("resize"))}catch{}}} /><a href={active.link} target="_blank" rel="noreferrer">Open full screen ↗</a></section>:<div className="grid-cards">{visible.map(x=><article className="card project-card" key={x.id||x.title}><ProjectLogo item={x}/><h2>{x.title}</h2><p>{x.desc}</p><div className="tag-row">{(x.tags||[]).map(t=><span className="tag" key={t}>{t}</span>)}</div>{x.link&&x.link!=='#'&&<button className="btn btn-primary" onClick={()=>setActive(x)}>Launch simulation →</button>}</article>)}</div>}
 {!active&&!visible.length&&<p>No matching simulations.</p>}</div></div>
}