import ProjectLogo,{mediaSource} from './ProjectLogo';
import { Link } from 'react-router-dom';
import { useSiteContent } from '../SiteContentContext';
export default function Footer(){
 const {content}=useSiteContent();const p=content.profile||{};const pages=content.settings?.features?.pages||{};const ui=content.settings?.features?.interface||{};
 return <footer className="footer"><div className="container footer-inner"><span className="footer-note">© {new Date().getFullYear()} {content.copy?.footerText||p.name||'Sadab.dev'}</span>
 <div className="footer-links">{pages.now!==false&&<Link to="/now">Now</Link>}{pages.guestbook!==false&&content.settings?.enableGuestbook!==false&&<Link to="/guestbook">Guestbook</Link>}{ui.commandPalette!==false&&<span className="mono-label">Ctrl K · Ctrl `</span>}</div>
 {ui.footerSocials!==false&&<div className="social-row">{(content.socials||[]).filter(s=>s.visible!==false).map(s=><a key={s.label} href={s.url} target="_blank" rel="noreferrer noopener" className="social-pill" aria-label={s.label} title={s.label}>{mediaSource(s)?<ProjectLogo item={s}/>:s.icon}</a>)}</div>}</div></footer>;
}
