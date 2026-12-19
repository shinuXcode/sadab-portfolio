import ProjectLogo, { mediaSource } from '../components/ProjectLogo';
import { Link } from 'react-router-dom';
import RobotMascot from '../components/RobotMascot';
import GitHubActivity from '../components/GitHubActivity';
import { useSiteContent } from '../SiteContentContext';
import { useSEO } from '../hooks/useSEO';
import { isFeatureOn } from '../utils/features';

export default function Home() {
  const { content } = useSiteContent();
  const profile = content.profile || {};
  const homepage = content.homepage || {};
  const copy = content.copy || {};
  const show = key => isFeatureOn(content, 'home', key);

  useSEO({
    title: content.seo?.title || (profile.name || 'Sadab') + ' — Developer Portfolio',
    description: content.seo?.description || profile.tagline || 'Student developer portfolio and interactive lab.',
    path: '/',
  });

  const featured = (content.projects || [])
    .filter(item => item.visible !== false && item.featured)
    .slice(0, 3);

  const announcement = content.settings?.announcementBar !== false
    && homepage.showAnnouncement
    && Boolean(homepage.announcement);

  return (
    <div className="page portfolio-home">
      <div className="container">
        {show('hero') && (
          <section className="hero-grid portfolio-hero">
            <div>
              <span className="eyebrow">{homepage.eyebrow || 'STUDENT DEVELOPER / BUILDER'}</span>
              <h1 className="hero-title">
                {homepage.headline || 'Hello, I’m ' + (profile.name?.split(' ')[0] || 'Sadab') + '.'}
                <br />
                <span className="accent">{homepage.subheadline || 'I build digital experiences.'}</span>
              </h1>
              <p className="hero-sub">
                {copy.homeIntro || profile.tagline || 'Building useful software and interactive learning tools.'}
              </p>
              <div className="btn-row">
                {show('primaryCTA') && isFeatureOn(content, 'pages', 'projects') && (
                  <Link to="/projects" className="btn btn-primary">
                    {homepage.primaryCta || 'Explore projects'} →
                  </Link>
                )}
                {show('secondaryCTA') && isFeatureOn(content, 'pages', 'simulations') && (
                  <Link to="/simulations" className="btn btn-ghost">
                    {homepage.secondaryCta || 'Explore simulations'} →
                  </Link>
                )}
              </div>
            </div>
            <RobotMascot />
          </section>
        )}

        {show('quote') && copy.quote && (
          <blockquote className="portfolio-quote">“{copy.quote}”</blockquote>
        )}

        {show('announcement') && announcement && (
          <div className="announcement-bar"><span className="pulse-dot" />{homepage.announcement}</div>
        )}

        {show('featuredProjects') && (
          <section className="section">
            <div className="section-head">
              <div>
                <span className="eyebrow">{copy.featuredEyebrow || 'SELECTED WORK'}</span>
                <h2 className="section-title">{copy.featuredTitle || 'Featured projects'}</h2>
              </div>
              {isFeatureOn(content, 'pages', 'projects') && (
                <Link className="mono-label" to="/projects">
                  {copy.featuredLinkLabel || 'All projects'} →
                </Link>
              )}
            </div>
            {featured.length ? (
              <div className="grid-cards">
                {featured.map(item => (
                  <article className="card project-card" key={item.id || item.title}>
                    {(item.coverImage || item.coverSvgCode) && (
                      <img
                        className="project-cover"
                        src={mediaSource({ image: item.coverImage, svgCode: item.coverSvgCode, driveFileId: item.coverDriveFileId })}
                        alt={item.coverImageAlt || item.title || 'Project cover'}
                        loading="lazy"
                        decoding="async"
                      />
                    )}
                    <ProjectLogo item={item} />
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                    <div className="tag-row">
                      {(item.tags || []).slice(0, 4).map(tag => <span className="tag" key={tag}>{tag}</span>)}
                    </div>
                    {item.status && <span className="project-status">{item.status}</span>}
                    {isFeatureOn(content, 'projects', 'liveDemoButton')
                      && item.showLiveButton !== false
                      && item.link
                      && item.link !== '#'
                      && (
                        <a
                          className="btn btn-ghost"
                          href={item.link}
                          target={item.link.startsWith('/') ? '_self' : '_blank'}
                          rel="noreferrer"
                        >
                          Live demo ↗
                        </a>
                      )}
                  </article>
                ))}
              </div>
            ) : <p className="hero-sub">Browse the project archive for current builds.</p>}
          </section>
        )}

        {show('physicsLab') && (
          <section className="section">
            <div className="section-head">
              <div>
                <span className="eyebrow">{copy.physicsEyebrow || 'INTERACTIVE LEARNING'}</span>
                <h2 className="section-title">{copy.physicsTitle || 'Sadab Physics Lab'}</h2>
              </div>
            </div>
            <div className="status-card">
              <div>
                <strong>{copy.physicsTitle || 'Sadab Physics Lab'}</strong>
                <p>{copy.physicsDescription || 'Run interactive experiments and explore mechanics directly in the browser.'}</p>
              </div>
              {isFeatureOn(content, 'pages', 'simulations') && (
                <Link to="/simulations" className="btn btn-ghost">Explore simulations →</Link>
              )}
            </div>
          </section>
        )}

        {show('currently') && (
          <section className="section">
            <div className="section-head">
              <h2 className="section-title">{copy.currentlyTitle || 'Currently'}</h2>
              {isFeatureOn(content, 'pages', 'now') && (
                <Link className="mono-label" to="/now">{copy.currentlyLinkLabel || 'See updates'} →</Link>
              )}
            </div>
            <div className="status-card">
              <span className="pulse-dot" />
              <div>
                <strong>{homepage.availability || 'Building, learning and experimenting.'}</strong>
                <p>{copy.currentlyDescription || 'Explore the latest work and experiments.'}</p>
              </div>
            </div>
          </section>
        )}

        {show('githubActivity') && profile.githubUsername && (
          <GitHubActivity username={profile.githubUsername} />
        )}
      </div>
    </div>
  );
}
