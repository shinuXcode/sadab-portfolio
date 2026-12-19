// CMS media is always rendered through an image element; SVG markup is never injected into the page.
function safeSvgSource(value) {
  if (typeof value !== 'string' || !/<svg(?:\s|>)/i.test(value)) return '';
  const safe = value
    .replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, '')
    .replace(/<foreignObject\b[^>]*>[\s\S]*?<\/foreignObject\s*>/gi, '')
    .replace(/\s+on[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/(?:href|xlink:href)\s*=\s*("|')\s*(?:javascript:|https?:|data:)[\s\S]*?\1/gi, '')
    .replace(/<\?xml[^>]*\?>/gi, '');
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(safe);
}
export function mediaSource(item = {}) {
  const svg = safeSvgSource(item.svgCode || item.svg || '');
  if (svg) return svg;
  return item.image || item.logo || item.imageUrl || (item.driveFileId ? '/api/gallery/image?fileId=' + encodeURIComponent(item.driveFileId) : '') || item.coverImage || (item.coverDriveFileId ? '/api/gallery/image?fileId=' + encodeURIComponent(item.coverDriveFileId) : '');
}
export default function ProjectLogo({ item = {}, className = '', alt }) {
  const src = mediaSource(item);
  const label = alt || (item.title || item.label || 'Project') + ' logo';
  return src
    ? <img className={['portfolio-logo', className].filter(Boolean).join(' ')} src={src} alt={label} loading="lazy" decoding="async" style={{ objectFit: item.imageFit || 'contain' }} />
    : <span className={['portfolio-logo', 'logo-fallback', className].filter(Boolean).join(' ')} aria-label={label}>{item.logoText || String(item.title || 'P').slice(0, 2).toUpperCase()}</span>;
}
