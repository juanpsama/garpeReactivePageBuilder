import { useBuilderStore } from '../store/useBuilderStore'
import { useState } from 'react'

const fieldEditors = {
  text: TextEditor,
  color: ColorEditor,
  number: NumberEditor,
  select: SelectEditor,
  textArray: TextArrayEditor,
  objectArray: ObjectArrayEditor,
  align: AlignEditor,
  boolean: BooleanEditor,
  headingLevel: HeadingLevelEditor,
}

function TextEditor({ value, onChange }) {
  return (
    <input
      type="text"
      value={value || ''}
      onChange={(e) => onChange(e.target.value)}
      style={inputStyle}
    />
  )
}

function ColorEditor({ value, onChange }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <input
        type="color"
        value={value || '#000000'}
        onChange={(e) => onChange(e.target.value)}
        style={{ width: 36, height: 36, borderRadius: 6, border: '1px solid #e2e8f0', cursor: 'pointer', padding: 0 }}
      />
      <input
        type="text"
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        style={{ ...inputStyle, flex: 1 }}
      />
    </div>
  )
}

function NumberEditor({ value, onChange, min, max, step }) {
  return (
    <input
      type="number"
      value={value ?? 0}
      onChange={(e) => onChange(Number(e.target.value))}
      min={min}
      max={max}
      step={step}
      style={inputStyle}
    />
  )
}

function SelectEditor({ value, onChange, options }) {
  return (
    <select
      value={value || ''}
      onChange={(e) => onChange(e.target.value)}
      style={inputStyle}
    >
      {(options || []).map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  )
}

function AlignEditor({ value, onChange }) {
  const aligns = [
    { value: 'left', label: '⫷' },
    { value: 'center', label: '⫿' },
    { value: 'right', label: '⫸' },
  ]
  return (
    <div style={{ display: 'flex', gap: 4 }}>
      {aligns.map((a) => (
        <button
          key={a.value}
          onClick={() => onChange(a.value)}
          style={{
            flex: 1,
            padding: '6px 8px',
            border: `1px solid ${value === a.value ? '#2563eb' : '#e2e8f0'}`,
            background: value === a.value ? '#eff6ff' : '#fff',
            borderRadius: 6,
            cursor: 'pointer',
            fontSize: '1rem',
          }}
        >
          {a.label}
        </button>
      ))}
    </div>
  )
}

function BooleanEditor({ value, onChange }) {
  return (
    <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: '0.875rem' }}>
      <input
        type="checkbox"
        checked={!!value}
        onChange={(e) => onChange(e.target.checked)}
        style={{ width: 16, height: 16, cursor: 'pointer' }}
      />
      Enabled
    </label>
  )
}

function HeadingLevelEditor({ value, onChange }) {
  const levels = ['h1', 'h2', 'h3', 'h4']
  return (
    <div style={{ display: 'flex', gap: 4 }}>
      {levels.map((l) => (
        <button
          key={l}
          onClick={() => onChange(l)}
          style={{
            flex: 1,
            padding: '6px 8px',
            border: `1px solid ${value === l ? '#2563eb' : '#e2e8f0'}`,
            background: value === l ? '#eff6ff' : '#fff',
            borderRadius: 6,
            cursor: 'pointer',
            fontWeight: 600,
            fontSize: { h1: '1rem', h2: '0.9rem', h3: '0.8rem', h4: '0.75rem' }[l],
          }}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  )
}

function TextArrayEditor({ value, onChange }) {
  const [items, setItems] = useState(value || [])
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      {(items || []).map((item, i) => (
        <div key={i} style={{ display: 'flex', gap: 4 }}>
          <input
            type="text"
            value={item}
            onChange={(e) => {
              const next = [...items]
              next[i] = e.target.value
              setItems(next)
              onChange(next)
            }}
            style={{ ...inputStyle, flex: 1 }}
          />
          <button
            onClick={() => {
              const next = items.filter((_, j) => j !== i)
              setItems(next)
              onChange(next)
            }}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444', padding: '0 4px' }}
          >
            ✕
          </button>
        </div>
      ))}
      <button
        onClick={() => {
          const next = [...items, '']
          setItems(next)
          onChange(next)
        }}
        style={{
          padding: '4px 8px',
          fontSize: '0.8rem',
          border: '1px dashed #94a3b8',
          borderRadius: 6,
          background: 'none',
          cursor: 'pointer',
          color: '#64748b',
        }}
      >
        + Add
      </button>
    </div>
  )
}

function ObjectArrayEditor({ value, onChange, fields }) {
  const [items, setItems] = useState(value || [])
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {(items || []).map((item, i) => (
        <div
          key={i}
          style={{
            border: '1px solid #e2e8f0',
            borderRadius: 8,
            padding: 12,
            background: '#f8fafc',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <strong style={{ fontSize: '0.8rem', textTransform: 'capitalize' }}>
              Item {i + 1}
            </strong>
            <button
              onClick={() => {
                const next = items.filter((_, j) => j !== i)
                setItems(next)
                onChange(next)
              }}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444' }}
            >
              ✕
            </button>
          </div>
          {(fields || []).map((field) => (
            <FieldRow
              key={field.key}
              label={field.label}
              type={field.type}
              value={item[field.key]}
              options={field.options}
              onChange={(val) => {
                const next = [...items]
                next[i] = { ...next[i], [field.key]: val }
                setItems(next)
                onChange(next)
              }}
            />
          ))}
        </div>
      ))}
      <button
        onClick={() => {
          const next = [...items, {}]
          setItems(next)
          onChange(next)
        }}
        style={{
          padding: '6px 12px',
          fontSize: '0.85rem',
          border: '1px dashed #94a3b8',
          borderRadius: 8,
          background: 'none',
          cursor: 'pointer',
          color: '#64748b',
        }}
      >
        + Add Item
      </button>
    </div>
  )
}

function FieldRow({ label, type, value, onChange, options }) {
  const Editor = fieldEditors[type]
  if (!Editor) return null
  return (
    <div style={{ marginBottom: 8 }}>
      <label style={labelStyle}>{label}</label>
      <Editor value={value} onChange={onChange} options={options} />
    </div>
  )
}

const inputStyle = {
  width: '100%',
  padding: '8px 10px',
  borderRadius: 6,
  border: '1px solid #e2e8f0',
  fontSize: '0.85rem',
  fontFamily: 'inherit',
  boxSizing: 'border-box',
  background: '#fff',
}

const labelStyle = {
  display: 'block',
  fontSize: '0.8rem',
  fontWeight: 500,
  color: '#475569',
  marginBottom: 4,
  textTransform: 'capitalize',
}

const WIDGET_FIELDS = {
  navbar: [
    { key: 'logo', label: 'Logo', type: 'text' },
    { key: 'links', label: 'Links', type: 'textArray' },
    { key: 'bgColor', label: 'Background', type: 'color' },
    { key: 'textColor', label: 'Text Color', type: 'color' },
    { key: 'sticky', label: 'Sticky', type: 'boolean' },
  ],
  hero: [
    { key: 'title', label: 'Title', type: 'text' },
    { key: 'subtitle', label: 'Subtitle', type: 'text' },
    { key: 'bgColor', label: 'Background', type: 'color' },
    { key: 'textColor', label: 'Text Color', type: 'color' },
    { key: 'align', label: 'Alignment', type: 'align' },
    { key: 'padding', label: 'Padding', type: 'number' },
    {
      key: 'actions', label: 'Actions', type: 'objectArray',
      fields: [
        { key: 'text', label: 'Text', type: 'text' },
        { key: 'bgColor', label: 'Background', type: 'color' },
        { key: 'textColor', label: 'Text Color', type: 'color' },
        { key: 'radius', label: 'Radius', type: 'number' },
      ],
    },
  ],
  button: [
    { key: 'text', label: 'Text', type: 'text' },
    { key: 'variant', label: 'Variant', type: 'select', options: [{ value: 'primary', label: 'Primary' }, { value: 'secondary', label: 'Secondary' }, { value: 'outline', label: 'Outline' }] },
    { key: 'size', label: 'Size', type: 'select', options: [{ value: 'sm', label: 'Small' }, { value: 'md', label: 'Medium' }, { value: 'lg', label: 'Large' }] },
    { key: 'fullWidth', label: 'Full Width', type: 'boolean' },
    { key: 'bgColor', label: 'Background', type: 'color' },
    { key: 'textColor', label: 'Text Color', type: 'color' },
    { key: 'radius', label: 'Radius', type: 'number' },
  ],
  card: [
    { key: 'title', label: 'Title', type: 'text' },
    { key: 'content', label: 'Content', type: 'text' },
    { key: 'bgColor', label: 'Background', type: 'color' },
    { key: 'textColor', label: 'Text Color', type: 'color' },
    { key: 'image', label: 'Image URL', type: 'text' },
    { key: 'padding', label: 'Padding', type: 'number' },
  ],
  image: [
    { key: 'src', label: 'Image URL', type: 'text' },
    { key: 'alt', label: 'Alt Text', type: 'text' },
    { key: 'radius', label: 'Radius', type: 'number' },
  ],
  text: [
    { key: 'content', label: 'Content', type: 'text' },
    { key: 'color', label: 'Color', type: 'color' },
    { key: 'size', label: 'Font Size', type: 'number' },
    { key: 'align', label: 'Alignment', type: 'align' },
    { key: 'weight', label: 'Weight', type: 'select', options: [{ value: 300, label: 'Light' }, { value: 400, label: 'Regular' }, { value: 600, label: 'Semi Bold' }, { value: 700, label: 'Bold' }] },
  ],
  heading: [
    { key: 'content', label: 'Content', type: 'text' },
    { key: 'level', label: 'Level', type: 'headingLevel' },
    { key: 'color', label: 'Color', type: 'color' },
    { key: 'align', label: 'Alignment', type: 'align' },
  ],
  container: [
    { key: 'bgColor', label: 'Background', type: 'color' },
    { key: 'padding', label: 'Padding', type: 'number' },
    { key: 'maxWidth', label: 'Max Width', type: 'number' },
  ],
  footer: [
    { key: 'text', label: 'Text', type: 'text' },
    { key: 'bgColor', label: 'Background', type: 'color' },
    { key: 'textColor', label: 'Text Color', type: 'color' },
    { key: 'links', label: 'Links', type: 'textArray' },
  ],
  columns: [
    { key: 'columns', label: 'Columns', type: 'number' },
    { key: 'gap', label: 'Gap', type: 'number' },
    { key: 'bgColor', label: 'Background', type: 'color' },
  ],
  flex: [
    { key: 'direction', label: 'Direction', type: 'select', options: [
      { value: 'row', label: 'Row' }, { value: 'column', label: 'Column' },
      { value: 'row-reverse', label: 'Row Reverse' }, { value: 'column-reverse', label: 'Column Reverse' },
    ]},
    { key: 'wrap', label: 'Wrap', type: 'select', options: [
      { value: 'nowrap', label: 'No Wrap' }, { value: 'wrap', label: 'Wrap' },
    ]},
    { key: 'justify', label: 'Justify', type: 'select', options: [
      { value: 'flex-start', label: 'Start' }, { value: 'center', label: 'Center' },
      { value: 'flex-end', label: 'End' }, { value: 'space-between', label: 'Space Between' },
      { value: 'space-around', label: 'Space Around' }, { value: 'space-evenly', label: 'Space Evenly' },
    ]},
    { key: 'align', label: 'Align', type: 'select', options: [
      { value: 'stretch', label: 'Stretch' }, { value: 'flex-start', label: 'Start' },
      { value: 'center', label: 'Center' }, { value: 'flex-end', label: 'End' },
    ]},
    { key: 'gap', label: 'Gap', type: 'number' },
    { key: 'padding', label: 'Padding', type: 'number' },
    { key: 'bgColor', label: 'Background', type: 'color' },
  ],
  spacer: [{ key: 'height', label: 'Height', type: 'number' }],
  divider: [
    { key: 'color', label: 'Color', type: 'color' },
    { key: 'thickness', label: 'Thickness', type: 'number' },
  ],
  gallery: [
    { key: 'images', label: 'Images', type: 'textArray' },
    { key: 'columns', label: 'Columns', type: 'number' },
    { key: 'gap', label: 'Gap', type: 'number' },
    { key: 'radius', label: 'Radius', type: 'number' },
  ],
  testimonials: [
    { key: 'bgColor', label: 'Background', type: 'color' },
    {
      key: 'items', label: 'Items', type: 'objectArray',
      fields: [
        { key: 'name', label: 'Name', type: 'text' },
        { key: 'role', label: 'Role', type: 'text' },
        { key: 'text', label: 'Text', type: 'text' },
        { key: 'avatar', label: 'Avatar URL', type: 'text' },
      ],
    },
  ],
  pricing: [
    {
      key: 'items', label: 'Plans', type: 'objectArray',
      fields: [
        { key: 'name', label: 'Name', type: 'text' },
        { key: 'price', label: 'Price', type: 'text' },
        { key: 'features', label: 'Features', type: 'textArray' },
        { key: 'cta', label: 'CTA Text', type: 'text' },
        { key: 'popular', label: 'Popular', type: 'boolean' },
      ],
    },
  ],
  features: [
    { key: 'columns', label: 'Columns', type: 'number' },
    {
      key: 'items', label: 'Items', type: 'objectArray',
      fields: [
        { key: 'title', label: 'Title', type: 'text' },
        { key: 'description', label: 'Description', type: 'text' },
        { key: 'icon', label: 'Icon', type: 'text' },
      ],
    },
  ],
  contactForm: [
    { key: 'email', label: 'Email', type: 'text' },
    { key: 'bgColor', label: 'Background', type: 'color' },
    { key: 'fields', label: 'Fields', type: 'textArray' },
    { key: 'submitText', label: 'Submit Text', type: 'text' },
  ],
  faq: [
    {
      key: 'items', label: 'Items', type: 'objectArray',
      fields: [
        { key: 'question', label: 'Question', type: 'text' },
        { key: 'answer', label: 'Answer', type: 'text' },
      ],
    },
  ],
  logoCloud: [{ key: 'logos', label: 'Logos', type: 'textArray' }],
  video: [
    { key: 'src', label: 'URL', type: 'text' },
    { key: 'height', label: 'Height', type: 'number' },
  ],
  iconList: [
    { key: 'color', label: 'Color', type: 'color' },
    {
      key: 'items', label: 'Items', type: 'objectArray',
      fields: [
        { key: 'icon', label: 'Icon', type: 'text' },
        { key: 'text', label: 'Text', type: 'text' },
      ],
    },
  ],
}

export default function PropertyPanel() {
  const selectedWidgetId = useBuilderStore((s) => s.selectedWidget)
  const pages = useBuilderStore((s) => s.pages)
  const updateWidgetProps = useBuilderStore((s) => s.updateWidgetProps)

  let widget = null
  for (const page of pages) {
    widget = page.widgets.find((w) => w.id === selectedWidgetId)
    if (widget) break
  }

  if (!widget) {
    return (
      <div style={{ width: 300, borderLeft: '1px solid #e2e8f0', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', fontSize: '0.9rem' }}>
        Select a widget to edit
      </div>
    )
  }

  const fields = WIDGET_FIELDS[widget.type] || []

  return (
    <div style={{ width: 300, borderLeft: '1px solid #e2e8f0', background: '#fff', overflow: 'auto' }}>
      <div style={{ padding: 16, borderBottom: '1px solid #e2e8f0' }}>
        <h3 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 600, textTransform: 'capitalize' }}>
          {widget.type} Properties
        </h3>
      </div>
      <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 4 }}>
        {fields.map((field) => (
          <FieldRow
            key={field.key}
            label={field.label}
            type={field.type}
            value={widget.props[field.key]}
            options={field.options}
            fields={field.fields}
            onChange={(val) => updateWidgetProps(widget.id, { [field.key]: val })}
          />
        ))}
      </div>
    </div>
  )
}
