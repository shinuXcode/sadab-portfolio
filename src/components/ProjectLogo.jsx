// SVG is rendered as an image, never injected into the document.
export function mediaSource(item={}){
 const svg=item.svgCode||'';
 if(svg.trim().startsWith('<svg'))return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
 return item.image||item.logo||item.imageUrl||(item.driveFileId?'/api/gallery/image?fileId='+encodeURIComponent(item.driveFileId):'');
}
export default function ProjectLogo({item={}}){
 const src=mediaSource(item);
 return src?<img className="portfolio-logo" src={src} alt={(item.title||item.label||'Project')+' logo'} loading="lazy"/>:<span className="portfolio-logo logo-fallback" aria-hidden="true">{item.logoText||String(item.title||'P').slice(0,2).toUpperCase()}</span>;
}
