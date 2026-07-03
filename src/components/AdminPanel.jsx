import React, { useState } from 'react';
import BlockEditor from './BlockEditor';

/* ─── Tiny helpers ──────────────────────────────────────────────────── */
const Section = ({ title, children, action }) => (
  <div style={{ background: '#fff', borderRadius: 18, boxShadow: '0 4px 24px rgba(0,0,0,0.10)', border: '1.5px solid #e5e7eb', marginBottom: 28, overflow: 'hidden' }}>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 22px', borderBottom: '1.5px solid #f3f4f6', background: '#f9fafb' }}>
      <span style={{ fontWeight: 800, fontSize: 15, color: '#1e3a5f', letterSpacing: 0.2 }}>{title}</span>
      {action}
    </div>
    <div style={{ padding: '18px 22px' }}>{children}</div>
  </div>
);

const Btn = ({ children, onClick, type = 'button', color = 'blue', small, disabled, style: extraStyle }) => {
  const palettes = {
    blue:   { bg: '#2563eb', hover: '#1d4ed8', text: '#fff' },
    green:  { bg: '#16a34a', hover: '#15803d', text: '#fff' },
    red:    { bg: '#dc2626', hover: '#b91c1c', text: '#fff' },
    yellow: { bg: '#f59e0b', hover: '#d97706', text: '#fff' },
    gray:   { bg: '#f3f4f6', hover: '#e5e7eb', text: '#374151' },
    purple: { bg: '#7c3aed', hover: '#6d28d9', text: '#fff' },
  };
  const p = palettes[color] || palettes.blue;
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{
        background: p.bg,
        color: p.text,
        border: 'none',
        borderRadius: small ? 8 : 12,
        padding: small ? '5px 12px' : '9px 18px',
        fontWeight: 700,
        fontSize: small ? 12 : 13,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.55 : 1,
        transition: 'background 0.15s',
        whiteSpace: 'nowrap',
        ...extraStyle,
      }}
      onMouseEnter={e => !disabled && (e.currentTarget.style.background = p.hover)}
      onMouseLeave={e => !disabled && (e.currentTarget.style.background = p.bg)}
    >
      {children}
    </button>
  );
};

const Label = ({ children }) => (
  <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 5 }}>
    {children}
  </label>
);

const Input = ({ ...props }) => (
  <input
    {...props}
    style={{
      width: '100%',
      padding: '8px 12px',
      border: '1.5px solid #d1d5db',
      borderRadius: 10,
      fontSize: 13,
      outline: 'none',
      background: '#fff',
      boxSizing: 'border-box',
      ...props.style,
    }}
    onFocus={e => (e.target.style.borderColor = '#2563eb')}
    onBlur={e => (e.target.style.borderColor = '#d1d5db')}
  />
);

const FieldRow = ({ label, children }) => (
  <div style={{ marginBottom: 14 }}>
    <Label>{label}</Label>
    {children}
  </div>
);

/* ─── Activity type badge colors ────────────────────────────────────── */
const TYPE_META = {
  selection: { label: '🔘 Opción Múltiple', color: '#7c3aed', bg: '#ede9fe' },
  sequence:  { label: '🔢 Secuencia',       color: '#b45309', bg: '#fef3c7' },
  robotsim:  { label: '🤖 Sim. Robot',      color: '#0369a1', bg: '#e0f2fe' },
  labeling:  { label: '🏷️ Etiquetado',      color: '#065f46', bg: '#d1fae5' },
};

/* ─── Activity editor sub-components ───────────────────────────────── */
function SelectionFields({ act, actIdx, onChange, onOptionChange }) {
  return (
    <div style={{ background: '#f5f3ff', border: '1.5px solid #c4b5fd', borderRadius: 12, padding: 14, marginTop: 10 }}>
      <Label>Opciones (marca la respuesta correcta con ○)</Label>
      {[0, 1, 2, 3].map(oIdx => (
        <div key={oIdx} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
          <input
            type="radio"
            name={`correct-${actIdx}`}
            checked={act.correct === oIdx}
            onChange={() => onChange(actIdx, 'correct', oIdx)}
            style={{ accentColor: '#7c3aed', width: 16, height: 16, cursor: 'pointer', flexShrink: 0 }}
          />
          <Input
            type="text"
            required
            value={act.options?.[oIdx] || ''}
            onChange={e => onOptionChange(actIdx, oIdx, e.target.value)}
            placeholder={`Opción ${String.fromCharCode(65 + oIdx)}`}
            style={{ flex: 1 }}
          />
          {act.correct === oIdx && (
            <span style={{ background: '#7c3aed', color: '#fff', borderRadius: 6, fontSize: 10, fontWeight: 700, padding: '2px 8px' }}>✓ Correcta</span>
          )}
        </div>
      ))}
    </div>
  );
}

function SequenceFields({ act, actIdx, onChange }) {
  return (
    <div style={{ background: '#fffbeb', border: '1.5px solid #fbbf24', borderRadius: 12, padding: 14, marginTop: 10 }}>
      <Label>Elementos en el orden correcto (separa con comas)</Label>
      <Input
        type="text"
        required
        value={(act.items || []).join(', ')}
        onChange={e => {
          const list = e.target.value.split(',').map(x => x.trim()).filter(x => x.length > 0);
          onChange(actIdx, 'items', list);
        }}
        placeholder="Ej. Sensor, Procesador, Actuador, Respuesta"
      />
      {(act.items || []).length > 0 && (
        <div style={{ display: 'flex', gap: 6, marginTop: 8, flexWrap: 'wrap' }}>
          {act.items.map((it, i) => (
            <span key={i} style={{ background: '#fef3c7', border: '1px solid #fbbf24', borderRadius: 6, padding: '2px 10px', fontSize: 12, fontWeight: 700, color: '#92400e' }}>
              {i + 1}. {it}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function RobotSimFields({ act, actIdx, onChange }) {
  const upd = (key, val) => onChange(actIdx, key, val);
  const updNested = (key, subKey, val) => {
    const prev = act[key] || {};
    upd(key, { ...prev, [subKey]: parseInt(val) || 0 });
  };
  const row = (lbl, key) => (
    <div>
      <Label>{lbl}</Label>
      <div style={{ display: 'flex', gap: 8 }}>
        {['x', 'y'].map(ax => (
          <div key={ax} style={{ flex: 1 }}>
            <Input
              type="number"
              min={0}
              max={9}
              value={act[key]?.[ax] ?? 0}
              onChange={e => updNested(key, ax, e.target.value)}
              style={{ textAlign: 'center' }}
            />
            <div style={{ textAlign: 'center', fontSize: 10, color: '#9ca3af', fontWeight: 600 }}>{ax.toUpperCase()}</div>
          </div>
        ))}
      </div>
    </div>
  );
  return (
    <div style={{ background: '#f0f9ff', border: '1.5px solid #7dd3fc', borderRadius: 12, padding: 14, marginTop: 10 }}>
      <Label>Configuración del Simulador</Label>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
        <div>
          <Label>Tamaño de la Grilla</Label>
          <Input
            type="number"
            min={3}
            max={8}
            value={act.gridSize || 5}
            onChange={e => upd('gridSize', parseInt(e.target.value) || 5)}
            style={{ textAlign: 'center' }}
          />
        </div>
        {row('🤖 Inicio Robot (X, Y)', 'robotStart')}
        {row('⭐ Posición Estrella (X, Y)', 'star')}
        {row('🏁 Posición Meta (X, Y)', 'finish')}
      </div>
      <Label>Comandos disponibles (comas)</Label>
      <Input
        type="text"
        value={(act.commands || ['adelante', 'derecha', 'izquierda']).join(', ')}
        onChange={e => {
          const cmds = e.target.value.split(',').map(x => x.trim()).filter(x => x.length > 0);
          upd('commands', cmds);
        }}
        placeholder="adelante, derecha, izquierda"
      />
    </div>
  );
}

function LabelingFields({ act, actIdx, onChange }) {
  return (
    <div style={{ background: '#f0fdf4', border: '1.5px solid #86efac', borderRadius: 12, padding: 14, marginTop: 10 }}>
      <Label>Etiquetas a colocar (separa con comas)</Label>
      <Input
        type="text"
        value={(act.labels || ['Cerebro', 'Sensores', 'Motores', 'Batería']).join(', ')}
        onChange={e => {
          const list = e.target.value.split(',').map(x => x.trim()).filter(x => x.length > 0);
          onChange(actIdx, 'labels', list);
        }}
        placeholder="Ej. Cerebro, Sensores, Motores, Batería"
      />
      <p style={{ fontSize: 11, color: '#6b7280', marginTop: 8 }}>
        Los puntos de anclaje se asignan automáticamente en orden: arriba, centro, abajo, lateral.
      </p>
    </div>
  );
}

/* ─── Single Activity Card ──────────────────────────────────────────── */
function ActivityCard({ act, actIdx, total, onChange, onOptionChange, onRemove, onMoveUp, onMoveDown }) {
  const meta = TYPE_META[act.type] || TYPE_META.selection;
  return (
    <div style={{
      background: '#fafafa',
      border: '1.5px solid #e5e7eb',
      borderRadius: 16,
      marginBottom: 14,
      overflow: 'hidden',
      boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
    }}>
      {/* Card header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 16px', background: '#f3f4f6', borderBottom: '1.5px solid #e5e7eb' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{
            background: meta.bg, color: meta.color,
            border: `1.5px solid ${meta.color}33`,
            borderRadius: 20, padding: '3px 12px',
            fontSize: 11, fontWeight: 800,
          }}>
            #{actIdx + 1} {meta.label}
          </span>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {actIdx > 0 && <Btn small color="gray" onClick={() => onMoveUp(actIdx)}>▲</Btn>}
          {actIdx < total - 1 && <Btn small color="gray" onClick={() => onMoveDown(actIdx)}>▼</Btn>}
          <Btn small color="red" onClick={() => onRemove(actIdx)}>✕ Quitar</Btn>
        </div>
      </div>

      {/* Card body */}
      <div style={{ padding: 16 }}>
        {/* Type selector */}
        <FieldRow label="Tipo de Actividad">
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {Object.entries(TYPE_META).map(([key, m]) => (
              <label key={key} style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '6px 14px',
                border: `2px solid ${act.type === key ? m.color : '#d1d5db'}`,
                borderRadius: 10,
                background: act.type === key ? m.bg : '#fff',
                cursor: 'pointer',
                fontSize: 12, fontWeight: 700,
                color: act.type === key ? m.color : '#6b7280',
                transition: 'all 0.15s',
              }}>
                <input type="radio" name={`type-${actIdx}`} value={key}
                  checked={act.type === key}
                  onChange={() => onChange(actIdx, 'type', key)}
                  style={{ display: 'none' }}
                />
                {m.label}
              </label>
            ))}
          </div>
        </FieldRow>

        {/* Question */}
        <FieldRow label="Enunciado / Pregunta *">
          <Input
            type="text"
            required
            value={act.question}
            onChange={e => onChange(actIdx, 'question', e.target.value)}
            placeholder="Escribe el enunciado de la pregunta aquí..."
          />
        </FieldRow>

        {/* Type-specific fields */}
        {act.type === 'selection' && <SelectionFields act={act} actIdx={actIdx} onChange={onChange} onOptionChange={onOptionChange} />}
        {act.type === 'sequence'  && <SequenceFields  act={act} actIdx={actIdx} onChange={onChange} />}
        {act.type === 'robotsim'  && <RobotSimFields  act={act} actIdx={actIdx} onChange={onChange} />}
        {act.type === 'labeling'  && <LabelingFields  act={act} actIdx={actIdx} onChange={onChange} />}

        {/* Explanation + Hint */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 14 }}>
          <FieldRow label="💡 Explicación (al responder)">
            <textarea
              value={act.explanation || ''}
              onChange={e => onChange(actIdx, 'explanation', e.target.value)}
              rows={2}
              placeholder="Ej. ¡Correcto! El sensor de ultrasonido detecta objetos..."
              style={{
                width: '100%', boxSizing: 'border-box',
                padding: '8px 12px',
                border: '1.5px solid #d1d5db', borderRadius: 10,
                fontSize: 12, resize: 'vertical', background: '#fff',
                outline: 'none',
              }}
              onFocus={e => (e.target.style.borderColor = '#2563eb')}
              onBlur={e => (e.target.style.borderColor = '#d1d5db')}
            />
          </FieldRow>
          <FieldRow label="🔍 Pista (opcional)">
            <textarea
              value={act.hint || ''}
              onChange={e => onChange(actIdx, 'hint', e.target.value)}
              rows={2}
              placeholder="Si tienes dudas, recuerda que..."
              style={{
                width: '100%', boxSizing: 'border-box',
                padding: '8px 12px',
                border: '1.5px solid #d1d5db', borderRadius: 10,
                fontSize: 12, resize: 'vertical', background: '#fff',
                outline: 'none',
              }}
              onFocus={e => (e.target.style.borderColor = '#2563eb')}
              onBlur={e => (e.target.style.borderColor = '#d1d5db')}
            />
          </FieldRow>
        </div>
      </div>
    </div>
  );
}

/* ─── Lesson Modal ──────────────────────────────────────────────────── */
function LessonModal({ mode, unitName, lessonData, onClose, onSubmit }) {
  const [title, setTitle] = useState(lessonData?.title || '');
  const [xp, setXp] = useState(lessonData?.xp || 20);
  const [activities, setActivities] = useState(
    lessonData?.activities ? JSON.parse(JSON.stringify(lessonData.activities)) : []
  );

  const addActivity = () => setActivities(prev => [
    ...prev,
    { type: 'selection', question: '', options: ['', '', '', ''], correct: 0, explanation: '', hint: '' }
  ]);

  const removeActivity = idx => setActivities(prev => prev.filter((_, i) => i !== idx));

  const changeActivity = (idx, field, value) => {
    setActivities(prev => {
      const copy = [...prev];
      copy[idx] = { ...copy[idx], [field]: value };
      return copy;
    });
  };

  const changeOption = (actIdx, optIdx, val) => {
    setActivities(prev => {
      const copy = [...prev];
      const opts = [...(copy[actIdx].options || ['', '', '', ''])];
      opts[optIdx] = val;
      copy[actIdx] = { ...copy[actIdx], options: opts };
      return copy;
    });
  };

  const moveActivity = (idx, dir) => {
    setActivities(prev => {
      const copy = [...prev];
      const target = idx + dir;
      if (target < 0 || target >= copy.length) return copy;
      [copy[idx], copy[target]] = [copy[target], copy[idx]];
      return copy;
    });
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!title.trim()) return;
    onSubmit({ title: title.trim(), xp: parseInt(xp) || 10, activities });
  };

  return (
    <div style={{
      position: 'fixed', inset: 0,
      background: 'rgba(0,0,0,0.55)',
      backdropFilter: 'blur(4px)',
      zIndex: 1000,
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'center',
      padding: '24px 16px',
      overflowY: 'auto',
    }}>
      <form onSubmit={handleSubmit} style={{
        background: '#fff',
        borderRadius: 22,
        boxShadow: '0 20px 80px rgba(0,0,0,0.25)',
        width: '100%', maxWidth: 760,
        overflow: 'hidden',
        marginBottom: 24,
      }}>
        {/* Modal header */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '18px 26px',
          background: 'linear-gradient(135deg, #1e3a5f, #2563eb)',
          color: '#fff',
        }}>
          <div>
            <div style={{ fontWeight: 800, fontSize: 18 }}>
              {mode === 'create' ? '➕ Nueva Lección' : '✏️ Editar Lección'}
            </div>
            <div style={{ fontSize: 12, opacity: 0.8, marginTop: 2 }}>Unidad: {unitName}</div>
          </div>
          <button type="button" onClick={onClose} style={{ background: 'rgba(255,255,255,0.2)', border: 'none', color: '#fff', borderRadius: 10, width: 36, height: 36, fontSize: 18, cursor: 'pointer', fontWeight: 700 }}>✕</button>
        </div>

        {/* Lesson basics */}
        <div style={{ padding: '20px 26px', borderBottom: '1.5px solid #f3f4f6', display: 'grid', gridTemplateColumns: '1fr auto', gap: 16, alignItems: 'end' }}>
          <FieldRow label="Título de la Lección *">
            <Input
              type="text"
              required
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Ej. Sensores y Actuadores"
            />
          </FieldRow>
          <div style={{ width: 110 }}>
            <Label>XP a Otorgar</Label>
            <Input
              type="number"
              required
              min={5}
              max={200}
              value={xp}
              onChange={e => setXp(e.target.value)}
              style={{ textAlign: 'center', fontWeight: 700, fontSize: 16 }}
            />
          </div>
        </div>

        {/* Activities area */}
        <div style={{ padding: '20px 26px' }}>
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            marginBottom: 16,
            padding: '10px 16px',
            background: '#f9fafb',
            border: '1.5px solid #e5e7eb',
            borderRadius: 12,
          }}>
            <div style={{ fontWeight: 700, fontSize: 13, color: '#374151' }}>
              📋 Actividades de la Lección
              <span style={{ marginLeft: 8, background: '#2563eb', color: '#fff', borderRadius: 20, padding: '1px 10px', fontSize: 11 }}>
                {activities.length}
              </span>
            </div>
            <Btn color="green" onClick={addActivity}>➕ Agregar Actividad</Btn>
          </div>

          {activities.length === 0 ? (
            <div style={{
              textAlign: 'center', padding: '40px 20px',
              border: '2.5px dashed #d1d5db',
              borderRadius: 16, color: '#9ca3af',
              fontWeight: 600, fontSize: 14,
            }}>
              <div style={{ fontSize: 40, marginBottom: 10 }}>📝</div>
              Ninguna actividad todavía.<br />
              <span style={{ fontSize: 12 }}>Haz clic en "Agregar Actividad" para comenzar.</span>
            </div>
          ) : (
            activities.map((act, actIdx) => (
              <ActivityCard
                key={actIdx}
                act={act}
                actIdx={actIdx}
                total={activities.length}
                onChange={changeActivity}
                onOptionChange={changeOption}
                onRemove={removeActivity}
                onMoveUp={(idx) => moveActivity(idx, -1)}
                onMoveDown={(idx) => moveActivity(idx, 1)}
              />
            ))
          )}
        </div>

        {/* Footer buttons */}
        <div style={{
          display: 'flex', gap: 12,
          padding: '16px 26px',
          borderTop: '1.5px solid #f3f4f6',
          background: '#f9fafb',
          position: 'sticky', bottom: 0,
        }}>
          <Btn type="button" color="gray" onClick={onClose} style={{ flex: 1, padding: '12px 0', fontSize: 14 }}>
            Cancelar
          </Btn>
          <Btn type="submit" color="blue" disabled={activities.length === 0} style={{ flex: 2, padding: '12px 0', fontSize: 14, fontWeight: 800 }}>
            {mode === 'create' ? '✅ Crear Lección' : '💾 Guardar Cambios'}
          </Btn>
        </div>
      </form>
    </div>
  );
}

/* ─── Unit Modal ────────────────────────────────────────────────────── */
function UnitModal({ mode, unit, onClose, onSubmit }) {
  const [name, setName] = useState(unit?.unit || '');
  const [icon, setIcon] = useState(unit?.icon || '🤖');
  const ICONS = ['🤖', '📜', '⚖️', '🔧', '💻', '🚀', '🧠', '⚙️', '🧬', '🎒', '🔬', '📡', '🛸', '🦾', '🌐'];

  const handleSubmit = e => {
    e.preventDefault();
    if (!name.trim()) return;
    onSubmit({ unit: name.trim(), icon });
  };

  return (
    <div style={{
      position: 'fixed', inset: 0,
      background: 'rgba(0,0,0,0.5)',
      backdropFilter: 'blur(4px)',
      zIndex: 1000,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 16,
    }}>
      <form onSubmit={handleSubmit} style={{
        background: '#fff', borderRadius: 20,
        boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
        width: '100%', maxWidth: 440,
        overflow: 'hidden',
      }}>
        <div style={{ padding: '18px 24px', background: 'linear-gradient(135deg, #1e3a5f, #2563eb)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontWeight: 800, fontSize: 17 }}>{mode === 'create' ? '➕ Crear Unidad' : '✏️ Editar Unidad'}</span>
          <button type="button" onClick={onClose} style={{ background: 'rgba(255,255,255,0.2)', border: 'none', color: '#fff', borderRadius: 8, width: 32, height: 32, fontSize: 16, cursor: 'pointer', fontWeight: 700 }}>✕</button>
        </div>
        <div style={{ padding: '22px 24px' }}>
          <FieldRow label="Nombre de la Unidad *">
            <Input type="text" required value={name} onChange={e => setName(e.target.value)} placeholder="Ej. Leyes de la Robótica" />
          </FieldRow>
          <FieldRow label="Ícono de la Unidad">
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <Input
                type="text"
                value={icon}
                onChange={e => setIcon(e.target.value)}
                style={{ width: 70, textAlign: 'center', fontSize: 22 }}
              />
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, flex: 1, background: '#f9fafb', padding: '8px', borderRadius: 10, border: '1.5px solid #e5e7eb' }}>
                {ICONS.map(em => (
                  <button
                    key={em} type="button" onClick={() => setIcon(em)}
                    style={{
                      background: icon === em ? '#dbeafe' : 'none',
                      border: icon === em ? '2px solid #2563eb' : '2px solid transparent',
                      borderRadius: 8, fontSize: 20, cursor: 'pointer', padding: '2px 4px',
                      transition: 'all 0.1s',
                    }}
                  >{em}</button>
                ))}
              </div>
            </div>
          </FieldRow>
          <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
            <Btn type="button" color="gray" onClick={onClose} style={{ flex: 1, padding: '11px 0' }}>Cancelar</Btn>
            <Btn type="submit" color="blue" style={{ flex: 1, padding: '11px 0', fontWeight: 800 }}>
              {mode === 'create' ? 'Crear' : 'Actualizar'}
            </Btn>
          </div>
        </div>
      </form>
    </div>
  );
}

/* ─── Lesson row inside unit ────────────────────────────────────────── */
function LessonRow({ lesson, unitId, onEdit, onDelete }) {
  const actCount = lesson.activities?.length || 0;
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '10px 16px',
      borderRadius: 12,
      background: '#fff',
      border: '1.5px solid #e5e7eb',
      marginBottom: 8,
      transition: 'box-shadow 0.15s',
    }}
      onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 4px 16px rgba(37,99,235,0.10)')}
      onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}
    >
      <div>
        <div style={{ fontWeight: 700, fontSize: 14, color: '#1e3a5f' }}>{lesson.title}</div>
        <div style={{ fontSize: 11, color: '#9ca3af', marginTop: 2 }}>
          <span style={{ background: '#ede9fe', color: '#7c3aed', borderRadius: 6, padding: '1px 8px', fontWeight: 700, marginRight: 6 }}>{lesson.xp} XP</span>
          {actCount} actividad{actCount !== 1 ? 'es' : ''}
          {actCount > 0 && (
            <span style={{ marginLeft: 6, color: '#d1d5db' }}>
              ({lesson.activities.map(a => TYPE_META[a.type]?.label?.split(' ')[0] || '?').join(' · ')})
            </span>
          )}
        </div>
      </div>
      <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
        <Btn small color="yellow" onClick={() => onEdit(lesson)}>✏️ Editar</Btn>
        <Btn small color="red" onClick={() => {
          if (confirm(`¿Eliminar la lección "${lesson.title}"?`)) onDelete(lesson.id);
        }}>🗑️</Btn>
      </div>
    </div>
  );
}

/* ─── Unit block ────────────────────────────────────────────────────── */
function UnitBlock({ unit, onEditUnit, onDeleteUnit, onAddLesson, onEditLesson, onDeleteLesson }) {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <div style={{
      background: '#fff',
      border: '2px solid #e5e7eb',
      borderRadius: 18,
      marginBottom: 18,
      overflow: 'hidden',
      boxShadow: '0 4px 18px rgba(0,0,0,0.07)',
    }}>
      {/* Unit header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '14px 20px',
        background: 'linear-gradient(90deg, #f0f7ff, #e8f0fe)',
        borderBottom: collapsed ? 'none' : '2px solid #e5e7eb',
        cursor: 'pointer',
      }}
        onClick={() => setCollapsed(c => !c)}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <span style={{ fontSize: 32, lineHeight: 1 }}>{unit.icon}</span>
          <div>
            <div style={{ fontWeight: 800, fontSize: 17, color: '#1e3a5f' }}>{unit.unit}</div>
            <div style={{ fontSize: 11, color: '#6b7280', fontWeight: 600 }}>
              {unit.lessons.length} lección{unit.lessons.length !== 1 ? 'es' : ''}
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }} onClick={e => e.stopPropagation()}>
          <Btn small color="blue" onClick={() => onAddLesson(unit.id)}>➕ Lección</Btn>
          <Btn small color="yellow" onClick={() => onEditUnit(unit)}>✏️</Btn>
          <Btn small color="red" onClick={() => {
            if (confirm(`¿Eliminar la unidad "${unit.unit}" y TODAS sus lecciones?`)) onDeleteUnit(unit.id);
          }}>🗑️</Btn>
          <span style={{ fontSize: 18, color: '#9ca3af', cursor: 'pointer', lineHeight: 1, display: 'flex', alignItems: 'center' }}>
            {collapsed ? '▶' : '▼'}
          </span>
        </div>
      </div>

      {/* Lessons */}
      {!collapsed && (
        <div style={{ padding: 16 }}>
          {unit.lessons.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '24px', border: '2px dashed #e5e7eb', borderRadius: 12, color: '#9ca3af', fontSize: 13, fontWeight: 600 }}>
              Sin lecciones — haz clic en "➕ Lección" para agregar.
            </div>
          ) : (
            unit.lessons.map(lesson => (
              <LessonRow
                key={lesson.id}
                lesson={lesson}
                unitId={unit.id}
                onEdit={(l) => onEditLesson(unit.id, l)}
                onDelete={(lid) => onDeleteLesson(unit.id, lid)}
              />
            ))
          )}
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   MAIN ADMIN PANEL COMPONENT
═══════════════════════════════════════════════════════════════════════ */
export default function AdminPanel({
  lessons,
  edu,
  data,
  onUpdateModuleLink,
  onSaveEdu,
  onCreateUnit,
  onEditUnit,
  onDeleteUnit,
  onCreateLesson,
  onEditLesson,
  onDeleteLesson,
  onRestoreDefaults,
  onShowConfirm,
}) {
  // Fallback in case onShowConfirm is not passed
  const confirmAction = onShowConfirm || ((msg, cb) => { if (window.confirm(msg)) cb(); });
  const [activeTab, setActiveTab] = useState('plan'); // 'plan' | 'theory' | 'links'

  // Unit modal
  const [unitModal, setUnitModal] = useState(null); // null | { mode, unit? }

  // Lesson modal
  const [lessonModal, setLessonModal] = useState(null); // null | { mode, unitId, unitName, lesson? }

  // Theory editor
  const [eduKey, setEduKey] = useState('historia');
  const [eduContent, setEduContent] = useState(edu['historia'] || '');

  const handleEduKeyChange = key => {
    setEduKey(key);
    setEduContent(edu[key] || '');
  };

  const handleSaveEdu = () => {
    onSaveEdu(eduKey, eduContent);
  };

  const TABS = [
    { id: 'plan',   icon: '📂', label: 'Plan de Estudios' },
    { id: 'theory', icon: '📝', label: 'Contenido Teórico' },
    { id: 'links',  icon: '🔗', label: 'Vincular Módulos' },
  ];

  const EDU_OPTIONS = [
    { value: 'historia',    label: '📜 Historia' },
    { value: 'leyes',       label: '⚖️ Leyes' },
    { value: 'queEsRobot',  label: '🤖 ¿Qué es un Robot?' },
    { value: 'partesRobot', label: '🔧 Partes del Robot' },
    { value: 'programacion',label: '💻 Programación' },
  ];

  const MODULE_OPTIONS = [
    { id: 'historia',    label: '📜 Historia' },
    { id: 'leyes',       label: '⚖️ Leyes' },
    { id: 'queEsRobot',  label: '🤖 ¿Qué es un Robot?' },
    { id: 'partesRobot', label: '🔧 Partes del Robot' },
    { id: 'programacion',label: '💻 Programación' },
  ];

  return (
    <div style={{ padding: '28px 24px', maxWidth: 900, margin: '0 auto', fontFamily: 'inherit' }}>

      {/* ── TOP HEADER ── */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 900, color: '#fff', textShadow: '0 2px 8px rgba(0,0,0,0.2)', margin: 0 }}>
            🛠️ Panel de Administración
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 13, marginTop: 4 }}>
            Gestiona unidades, lecciones, preguntas y contenido teórico de la plataforma.
          </p>
        </div>
        <Btn color="red" onClick={() =>
          confirmAction('¿Restaurar la base de datos por defecto? Se perderán todos los cambios personalizados.', onRestoreDefaults)
        }>
          ↩️ Restaurar Defaults
        </Btn>
      </div>

      {/* ── TABS ── */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 24, background: 'rgba(255,255,255,0.15)', padding: 6, borderRadius: 14, backdropFilter: 'blur(6px)' }}>
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              flex: 1,
              padding: '10px 0',
              border: 'none',
              borderRadius: 10,
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
              transition: 'all 0.2s',
              background: activeTab === tab.id ? '#fff' : 'transparent',
              color: activeTab === tab.id ? '#2563eb' : 'rgba(255,255,255,0.85)',
              boxShadow: activeTab === tab.id ? '0 2px 12px rgba(0,0,0,0.12)' : 'none',
            }}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      {/* ══════════ TAB: PLAN DE ESTUDIOS ══════════ */}
      {activeTab === 'plan' && (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
            <div style={{ color: '#fff', fontWeight: 700, fontSize: 15, opacity: 0.9 }}>
              {lessons.length} unidad{lessons.length !== 1 ? 'es' : ''} registrada{lessons.length !== 1 ? 's' : ''}
            </div>
            <Btn color="green" onClick={() => setUnitModal({ mode: 'create' })}>
              ➕ Nueva Unidad
            </Btn>
          </div>

          {lessons.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', background: '#fff', borderRadius: 18, color: '#9ca3af', fontWeight: 600 }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>📦</div>
              No hay unidades creadas. Haz clic en "Nueva Unidad" para empezar.
            </div>
          ) : (
            lessons.map(unit => (
              <UnitBlock
                key={unit.id}
                unit={unit}
                onEditUnit={u => setUnitModal({ mode: 'edit', unit: u })}
                onDeleteUnit={uid => onDeleteUnit(uid)}
                onAddLesson={uid => {
                  const u = lessons.find(x => x.id === uid);
                  setLessonModal({ mode: 'create', unitId: uid, unitName: u?.unit || '', lesson: null });
                }}
                onEditLesson={(uid, lesson) => {
                  const u = lessons.find(x => x.id === uid);
                  setLessonModal({ mode: 'edit', unitId: uid, unitName: u?.unit || '', lesson });
                }}
                onDeleteLesson={(uid, lid) => onDeleteLesson(uid, lid)}
              />
            ))
          )}
        </div>
      )}

      {/* ══════════ TAB: CONTENIDO TEÓRICO ══════════ */}
      {activeTab === 'theory' && (
        <Section
          title="📝 Editor de Contenido Teórico (HTML)"
          action={
            <select
              value={eduKey}
              onChange={e => handleEduKeyChange(e.target.value)}
              style={{ padding: '6px 12px', border: '1.5px solid #d1d5db', borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}
            >
              {EDU_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          }
        >
          <p style={{ fontSize: 12, color: '#9ca3af', marginBottom: 10 }}>
            Usa el editor visual para crear bloques (títulos, párrafos, listas, imágenes y más). Guarda cuando termines.
          </p>
          <BlockEditor
            initialHtml={eduContent}
            keyProp={eduKey}
            onSave={(html) => {
              setEduContent(html);
              onSaveEdu(eduKey, html);
            }}
            onCancel={() => { /* noop */ }}
          />
        </Section>
      )}

      {/* ══════════ TAB: VINCULAR MÓDULOS ══════════ */}
      {activeTab === 'links' && (
        <Section title="🔗 Vincular Actividades a Módulos Teóricos">
          <p style={{ fontSize: 13, color: '#6b7280', marginBottom: 18, lineHeight: 1.6 }}>
            Cada módulo teórico puede tener un botón que lanza directamente una lección de práctica. Selecciona qué lección aparece en cada módulo.
          </p>
          <div style={{ display: 'grid', gap: 14 }}>
            {MODULE_OPTIONS.map(mod => (
              <div key={mod.id} style={{ display: 'grid', gridTemplateColumns: '160px 1fr', alignItems: 'center', gap: 16 }}>
                <span style={{ fontWeight: 700, fontSize: 14, color: '#374151' }}>{mod.label}</span>
                <select
                  value={(data.moduleLinks && data.moduleLinks[mod.id]) || ''}
                  onChange={e => onUpdateModuleLink(mod.id, e.target.value)}
                  style={{
                    padding: '8px 12px',
                    border: '1.5px solid #d1d5db',
                    borderRadius: 10, fontSize: 13,
                    fontWeight: 600, cursor: 'pointer', outline: 'none',
                    background: '#f9fafb',
                  }}
                  onFocus={e => (e.target.style.borderColor = '#2563eb')}
                  onBlur={e => (e.target.style.borderColor = '#d1d5db')}
                >
                  <option value="">— Sin lección vinculada —</option>
                  {lessons.flatMap(u => u.lessons).map(l => (
                    <option key={l.id} value={l.id}>{l.title}</option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* ══════════ UNIT MODAL ══════════ */}
      {unitModal && (
        <UnitModal
          mode={unitModal.mode}
          unit={unitModal.unit}
          onClose={() => setUnitModal(null)}
          onSubmit={data => {
            if (unitModal.mode === 'create') onCreateUnit(data);
            else onEditUnit(unitModal.unit.id, data);
            setUnitModal(null);
          }}
        />
      )}

      {/* ══════════ LESSON MODAL ══════════ */}
      {lessonModal && (
        <LessonModal
          mode={lessonModal.mode}
          unitName={lessonModal.unitName}
          lessonData={lessonModal.lesson}
          onClose={() => setLessonModal(null)}
          onSubmit={data => {
            if (lessonModal.mode === 'create') onCreateLesson(lessonModal.unitId, data);
            else onEditLesson(lessonModal.unitId, lessonModal.lesson.id, data);
            setLessonModal(null);
          }}
        />
      )}
    </div>
  );
}
