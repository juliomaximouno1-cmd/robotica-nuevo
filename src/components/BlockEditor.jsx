import React, { useEffect, useState } from 'react';

function htmlToBlocks(html) {
  if (!html) return [];
  try {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const nodes = Array.from(doc.body.childNodes);
    const blocks = nodes.map(n => {
      if (n.nodeType === 3) return { type: 'parrafo', text: n.textContent || '' };
      const tag = n.tagName && n.tagName.toLowerCase();
      if (tag === 'h1') return { type: 'titulo', text: n.textContent };
      if (tag === 'h2') return { type: 'subtitulo', text: n.textContent };
      if (tag === 'p') return { type: 'parrafo', text: n.innerHTML };
      if (tag === 'blockquote') return { type: 'destacado', text: n.innerHTML };
      if (tag === 'ul') return { type: 'lista', items: Array.from(n.querySelectorAll('li')).map(li => li.innerHTML) };
      if (tag === 'pre' || tag === 'code') return { type: 'codigo', text: n.textContent };
      if (tag === 'img') return { type: 'imagen', src: n.getAttribute('src') || '', alt: n.getAttribute('alt') || '' };
      // tarjeta fallback: detect a div with data-card
      if (tag === 'div' && n.dataset && n.dataset.card === '1') {
        return { type: 'tarjeta', icon: n.dataset.icon || '', title: n.dataset.title || '', desc: n.dataset.desc || '' };
      }
      return { type: 'parrafo', text: n.innerHTML || '' };
    });
    return blocks;
  } catch (e) {
    return [{ type: 'parrafo', text: html }];
  }
}

function blocksToHtml(blocks) {
  return blocks.map(b => {
    switch (b.type) {
      case 'titulo': return `<h1>${b.text || ''}</h1>`;
      case 'subtitulo': return `<h2>${b.text || ''}</h2>`;
      case 'parrafo': return `<p>${b.text || ''}</p>`;
      case 'destacado': return `<blockquote>${b.text || ''}</blockquote>`;
      case 'lista': return `<ul>${(b.items||[]).map(i => `<li>${i}</li>`).join('')}</ul>`;
      case 'codigo': return `<pre><code>${(b.text||'').replace(/</g,'&lt;')}</code></pre>`;
      case 'imagen': return `<img src="${b.src||''}" alt="${b.alt||''}" />`;
      case 'tarjeta': return `<div data-card="1" data-icon="${(b.icon||'')}" data-title="${(b.title||'')}" data-desc="${(b.desc||'')}"><strong>${b.icon||''} ${b.title||''}</strong><p>${b.desc||''}</p></div>`;
      default: return `<p>${b.text || ''}</p>`;
    }
  }).join('\n');
}

export default function BlockEditor({ initialHtml, onSave, onCancel, keyProp }) {
  const [blocks, setBlocks] = useState(() => htmlToBlocks(initialHtml));
  const [preview, setPreview] = useState(false);

  useEffect(() => {
    setBlocks(htmlToBlocks(initialHtml));
  }, [initialHtml, keyProp]);

  const updateBlock = (idx, field, value) => {
    setBlocks(prev => {
      const copy = [...prev];
      copy[idx] = { ...copy[idx], [field]: value };
      return copy;
    });
  };

  const addBlock = (type) => {
    const defaults = {
      titulo: { type: 'titulo', text: '' },
      subtitulo: { type: 'subtitulo', text: '' },
      parrafo: { type: 'parrafo', text: '' },
      destacado: { type: 'destacado', text: '' },
      lista: { type: 'lista', items: [''] },
      tarjeta: { type: 'tarjeta', icon: '', title: '', desc: '' },
      codigo: { type: 'codigo', text: '' },
      imagen: { type: 'imagen', src: '', alt: '' },
    };
    setBlocks(prev => [...prev, { ...defaults[type] }]);
  };

  const addImageFile = async (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const src = reader.result;
      setBlocks(prev => [...prev, { type: 'imagen', src, alt: file.name }]);
    };
    reader.readAsDataURL(file);
  };

  const removeBlock = (idx) => {
    if (!confirm('¿Eliminar este bloque?')) return;
    setBlocks(prev => prev.filter((_, i) => i !== idx));
  };

  const moveBlock = (idx, dir) => {
    setBlocks(prev => {
      const copy = [...prev];
      const to = idx + dir;
      if (to < 0 || to >= copy.length) return copy;
      [copy[idx], copy[to]] = [copy[to], copy[idx]];
      return copy;
    });
  };

  const addListItem = (idx) => {
    setBlocks(prev => {
      const copy = [...prev];
      copy[idx].items = copy[idx].items || [];
      copy[idx].items.push('');
      return copy;
    });
  };

  const updateListItem = (bIdx, iIdx, val) => {
    setBlocks(prev => {
      const copy = [...prev];
      copy[bIdx].items = copy[bIdx].items || [];
      copy[bIdx].items[iIdx] = val;
      return copy;
    });
  };

  return (
    <div>
      <div style={{ marginBottom: 12, display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
        <button type="button" onClick={() => addBlock('titulo')} style={{ padding: '8px 10px' }}>🔤 Título</button>
        <button type="button" onClick={() => addBlock('subtitulo')} style={{ padding: '8px 10px' }}>📝 Subtítulo</button>
        <button type="button" onClick={() => addBlock('parrafo')} style={{ padding: '8px 10px' }}>¶ Párrafo</button>
        <button type="button" onClick={() => addBlock('destacado')} style={{ padding: '8px 10px' }}>💡 Destacado</button>
        <button type="button" onClick={() => addBlock('lista')} style={{ padding: '8px 10px' }}>• Lista</button>
        <button type="button" onClick={() => addBlock('tarjeta')} style={{ padding: '8px 10px' }}>🃏 Tarjeta</button>
        <button type="button" onClick={() => addBlock('codigo')} style={{ padding: '8px 10px' }}>{'<>'} Código</button>
        <label style={{ padding: '8px 10px', display: 'inline-block', cursor: 'pointer', background: '#fff', border: '1px solid #e5e7eb', borderRadius: 6 }}>
          🖼 Imagen
          <input type="file" accept="image/*" style={{ display: 'none' }} onChange={e => addImageFile(e.target.files && e.target.files[0])} />
        </label>
        <button type="button" onClick={() => setPreview(p => !p)} style={{ padding: '8px 10px' }}>{preview ? '✖ Cerrar Vista' : '👁 Vista previa'}</button>
      </div>

      {preview ? (
        <div style={{ padding: 12, background: '#fff', borderRadius: 10, border: '1px solid #e5e7eb' }} dangerouslySetInnerHTML={{ __html: blocksToHtml(blocks) }} />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {blocks.map((b, i) => (
            <div key={i} style={{ border: '1px solid #e5e7eb', borderRadius: 10, padding: 10, background: '#fff' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <strong style={{ textTransform: 'capitalize' }}>{b.type}</strong>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button type="button" onClick={() => moveBlock(i, -1)}>▲</button>
                  <button type="button" onClick={() => moveBlock(i, 1)}>▼</button>
                  <button type="button" onClick={() => removeBlock(i)} style={{ color: '#b91c1c' }}>✕</button>
                </div>
              </div>

              {b.type === 'titulo' && (
                <input value={b.text} onChange={e => updateBlock(i, 'text', e.target.value)} placeholder="Título" style={{ width: '100%', padding: 8 }} />
              )}

              {b.type === 'subtitulo' && (
                <input value={b.text} onChange={e => updateBlock(i, 'text', e.target.value)} placeholder="Subtítulo" style={{ width: '100%', padding: 8 }} />
              )}

              {b.type === 'parrafo' && (
                <textarea value={b.text} onChange={e => updateBlock(i, 'text', e.target.value)} placeholder="Párrafo" rows={3} style={{ width: '100%', padding: 8 }} />
              )}

              {b.type === 'destacado' && (
                <textarea value={b.text} onChange={e => updateBlock(i, 'text', e.target.value)} placeholder="Texto destacado" rows={2} style={{ width: '100%', padding: 8, background: '#fffbeb' }} />
              )}

              {b.type === 'lista' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {(b.items || []).map((it, ii) => (
                    <div key={ii} style={{ display: 'flex', gap: 8 }}>
                      <input value={it} onChange={e => updateListItem(i, ii, e.target.value)} style={{ flex: 1, padding: 8 }} />
                      <button type="button" onClick={() => {
                        setBlocks(prev => {
                          const copy = [...prev];
                          copy[i].items.splice(ii,1);
                          return copy;
                        });
                      }}>🗑</button>
                    </div>
                  ))}
                  <button type="button" onClick={() => addListItem(i)} style={{ alignSelf: 'flex-start' }}>➕ Añadir ítem</button>
                </div>
              )}

              {b.type === 'tarjeta' && (
                <div style={{ display: 'grid', gap: 6 }}>
                  <input value={b.icon} onChange={e => updateBlock(i, 'icon', e.target.value)} placeholder="Ícono (emoji)" style={{ width: 120, padding: 8 }} />
                  <input value={b.title} onChange={e => updateBlock(i, 'title', e.target.value)} placeholder="Título" style={{ padding: 8 }} />
                  <textarea value={b.desc} onChange={e => updateBlock(i, 'desc', e.target.value)} placeholder="Descripción" rows={2} style={{ padding: 8 }} />
                </div>
              )}

              {b.type === 'codigo' && (
                <textarea value={b.text} onChange={e => updateBlock(i, 'text', e.target.value)} placeholder="Código" rows={4} style={{ fontFamily: 'monospace', padding: 8, background: '#0f172a', color: '#d1fae5' }} />
              )}

              {b.type === 'imagen' && (
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <input value={b.src} onChange={e => updateBlock(i, 'src', e.target.value)} placeholder="URL de la imagen" style={{ flex: 1, padding: 8 }} />
                  <input value={b.alt} onChange={e => updateBlock(i, 'alt', e.target.value)} placeholder="Alt" style={{ width: 180, padding: 8 }} />
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <div style={{ marginTop: 14, display: 'flex', gap: 8 }}>
        <button type="button" onClick={() => onSave(blocksToHtml(blocks))} style={{ padding: '10px 14px', background: '#2563eb', color: '#fff', borderRadius: 10 }}>💾 Guardar</button>
        {onCancel && <button type="button" onClick={onCancel} style={{ padding: '10px 14px', background: '#e5e7eb', borderRadius: 10 }}>Cancelar</button>}
      </div>
    </div>
  );
}
