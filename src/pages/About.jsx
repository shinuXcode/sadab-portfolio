import RobotMascot from '../components/RobotMascot';
import { useSiteContent } from '../SiteContentContext';
import { useSEO } from '../hooks/useSEO';
export default function About() {
  const { content } = useSiteContent();
  const profile = content.profile || {};
  const copy = content.copy || {};
  useSEO({ title: 'About — Sadab.dev', description: `About ${profile.name || 'Sadab'}, student developer building practical software and learning tools.`, path: '/about' });
  return <div className="page"><div className="container">
    <section className="hero-grid about-hero"><div><span className="eyebrow">ABOUT / PROFILE</span><h1 className="hero-title">{copy.aboutTitle || 'About Sadab'}</h1><p className="hero-sub">{copy.aboutIntro || profile.bio}</p><div className="btn-row">{profile.resumeDriveLink && <a href={profile.resumeDriveLink} target="_blank" rel="noreferrer" className="btn btn-primary">View resume ↗</a>}<a href="https://github.com/shinuXcode" target="_blank" rel="noreferrer" className="btn btn-ghost">GitHub profile ↗</a></div></div><RobotMascot size={220}/></section>
    <section className="section about-story"><article className="about-copy"><span className="eyebrow">FOCUS</span><h2 className="section-title">{copy.aboutFocusTitle || 'What I focus on'}</h2><p>{copy.aboutFocus || 'Clear workflows, local-first data, responsive interfaces and software that solves a real problem.'}</p></article><article className="about-copy"><span className="eyebrow">PROCESS</span><h2 className="section-title">{copy.aboutApproachTitle || 'How I approach a problem'}</h2><p>{copy.aboutApproach || 'Understand the problem, build a useful first version, test edge cases and improve the details.'}</p></article></section>
    <section className="section" id="skills"><span className="eyebrow">CURRENT TOOLKIT</span><h2 className="section-title">Tools and areas I am learning</h2><div className="grid-cards">{(content.skills || []).map(skill => <article className="card" key={skill.id || skill.name}><h3>{skill.name}</h3><p>{skill.note || 'Learning through practical projects.'}</p></article>)}</div></section>
    <p className="about-location">{profile.role || 'Student Developer'} · {profile.location || 'India'}</p>
  </div></div>;
}
