import React, { useMemo } from 'react';
import { mediaSource } from './ProjectLogo';

const emptyItem = () => ({
  id: `lab-gallery-${crypto?.randomUUID?.() || Date.now()}`,
  title: 'New lab image', caption: '', alt: '', image: '', svgCode: '', driveFileId: '',
  visible: true, fit: 'cover', position: '50% 50%', frameWidth: 16, frameHeight: 9,
});
const driveId = (value = '') => {
  const match = String(value).match(/(?:\/d\/|[?&]id=)([A-Za-z0-9_-]{10,})/);
  return match ? match[1] : String(value).trim();
};
export function createLabGalleryItem() { return emptyItem(); }
export default function LabGalleryManager({ items = [], setItems }) {
  const update = (index, key, value) => setItems(items.map((item, i) => (i === index ? { ...item, [key]: value } : item)));
  const normalized = useMemo(() => (Array.isArray(items) ? items : []), [items]);
  return <div>
    <div className="admin-section-title"><div><h2>Lab Gallery</h2><p className="admin-help">Add an image URL, SVG markup or Google Drive file. This gallery is separate from the public Gallery page.</p></div><button className="btn btn-primary" onClick={() => setItems([...normalized, emptyItem()])}>+ Add lab image</button></div>
    <div className="admin-list">{normalized.map((item, index) => {
      const src = mediaSource(item); const width = Number(item.frameWidth) || 16; const height = Number(item.frameHeight) || 9;
      return <div className="admin-item" key={item.id || index}>
        <div className="admin-item-head"><strong>{item.title || `Lab image ${index + 1}`}</strong><button className="danger-btn" onClick={() => setItems(normalized.filter((_, i) => i !== index))}>Delete</button></div>
        <div className="admin-form-grid">
          <label className="field"><span>Title</span><input value={item.title || ''} onChange={event => update(index, 'title', event.target.value)}/></label>
          <label className="field"><span>Image URL (PNG, JPG, WebP or SVG)</span><input value={item.image || ''} onChange={event => update(index, 'image', event.target.value)}/></label>
          <label className="field"><span>SVG markup (compiled as image)</span><textarea value={item.svgCode || ''} onChange={event => update(index, 'svgCode', event.target.value)}/></label>
          <label className="field"><span>Google Drive URL / file ID</span><input value={item.driveFileId || ''} onChange={event => update(index, 'driveFileId', driveId(event.target.value))}/></label>
          <label className="field"><span>Alt text</span><input value={item.alt || ''} onChange={event => update(index, 'alt', event.target.value)}/></label>
          <label className="field"><span>Caption</span><textarea value={item.caption || ''} onChange={event => update(index, 'caption', event.target.value)}/></label>
          <label className="field"><span>Frame width</span><input type="number" min="1" max="100" value={width} onChange={event => update(index, 'frameWidth', Number(event.target.value) || 1)}/></label>
          <label className="field"><span>Frame height</span><input type="number" min="1" max="100" value={height} onChange={event => update(index, 'frameHeight', Number(event.target.value) || 1)}/></label>
          <label className="field"><span>Fit</span><select value={item.fit || 'cover'} onChange={event => update(index, 'fit', event.target.value)}><option value="cover">Cover</option><option value="contain">Contain</option><option value="fill">Stretch</option></select></label>
          <label className="field"><span>Horizontal position</span><input type="range" min="0" max="100" value={parseFloat(String(item.position || '50% 50%').split(' ')[0]) || 50} onChange={event => update(index, 'position', `${event.target.value}% ${String(item.position || '50% 50%').split(' ')[1] || '50%'}`)}/></label>
          <label className="field"><span>Vertical position</span><input type="range" min="0" max="100" value={parseFloat(String(item.position || '50% 50%').split(' ')[1]) || 50} onChange={event => update(index, 'position', `${String(item.position || '50% 50%').split(' ')[0] || '50%'} ${event.target.value}%`)}/></label>
        </div>
        <div style={{ marginTop: 16, maxWidth: 520 }}><div style={{ aspectRatio: `${width} / ${height}`, overflow: 'hidden', borderRadius: 12, background: 'rgba(127,127,127,.08)', border: '1px solid rgba(127,127,127,.18)' }}>
          {src ? <img src={src} alt={item.alt || item.title || 'Lab preview'} style={{ width: '100%', height: '100%', display: 'block', objectFit: item.fit || 'cover', objectPosition: item.position || '50% 50%' }}/> : <div className="admin-help" style={{padding:24}}>Add an image URL, SVG or Drive file to preview it here.</div>}
        </div></div>
        <label className="check-field" style={{ marginTop: 12 }}><input type="checkbox" checked={item.visible !== false} onChange={event => update(index, 'visible', event.target.checked)}/>Show in Lab</label>
      </div>;
    })}</div>
  </div>;
}
