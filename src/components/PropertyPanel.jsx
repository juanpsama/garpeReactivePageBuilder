import { useBuilderStore } from '../store/useBuilderStore'
import { useState } from 'react'

const inputClass = "w-full px-2.5 py-2 rounded-md border border-slate-200 text-sm"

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
      className={inputClass}
    />
  )
}

function ColorEditor({ value, onChange }) {
  return (
    <div className="flex items-center gap-2">
      <input
        type="color"
        value={value || '#000000'}
        onChange={(e) => onChange(e.target.value)}
        className="w-9 h-9 rounded-md border border-slate-200 cursor-pointer p-0"
      />
      <input
        type="text"
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        className={`${inputClass} flex-1`}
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
      className={inputClass}
    />
  )
}

function SelectEditor({ value, onChange, options }) {
  return (
    <select
      value={value || ''}
      onChange={(e) => onChange(e.target.value)}
      className={inputClass}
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
    <div className="flex gap-1">
      {aligns.map((a) => (
        <button
          key={a.value}
          onClick={() => onChange(a.value)}
          className="flex-1 px-2 py-1.5 rounded-md cursor-pointer text-base"
          style={{
            border: `1px solid ${value === a.value ? '#2563eb' : '#e2e8f0'}`,
            background: value === a.value ? '#eff6ff' : '#fff',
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
    <label className="flex items-center gap-2 cursor-pointer text-sm">
      <input
        type="checkbox"
        checked={!!value}
        onChange={(e) => onChange(e.target.checked)}
        className="w-4 h-4 cursor-pointer"
      />
      Enabled
    </label>
  )
}

function HeadingLevelEditor({ value, onChange }) {
  const levels = ['h1', 'h2', 'h3', 'h4']
  return (
    <div className="flex gap-1">
      {levels.map((l) => (
        <button
          key={l}
          onClick={() => onChange(l)}
          className="flex-1 px-2 py-1.5 rounded-md cursor-pointer font-semibold"
          style={{
            border: `1px solid ${value === l ? '#2563eb' : '#e2e8f0'}`,
            background: value === l ? '#eff6ff' : '#fff',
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
    <div className="flex flex-col gap-1">
      {(items || []).map((item, i) => (
        <div key={i} className="flex gap-1">
          <input
            type="text"
            value={item}
            onChange={(e) => {
              const next = [...items]
              next[i] = e.target.value
              setItems(next)
              onChange(next)
            }}
            className={`${inputClass} flex-1`}
          />
          <button
            onClick={() => {
              const next = items.filter((_, j) => j !== i)
              setItems(next)
              onChange(next)
            }}
            className="bg-transparent border-none cursor-pointer text-red-500 px-1"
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
        className="px-2 py-1 text-xs border border-dashed border-slate-400 rounded-md bg-transparent cursor-pointer text-slate-500"
      >
        + Add
      </button>
    </div>
  )
}

function ObjectArrayEditor({ value, onChange, fields }) {
  const [items, setItems] = useState(value || [])
  return (
    <div className="flex flex-col gap-2">
      {(items || []).map((item, i) => (
        <div
          key={i}
          className="border border-slate-200 rounded-lg p-3 bg-slate-50"
        >
          <div className="flex justify-between mb-2">
            <strong className="text-xs capitalize">
              Item {i + 1}
            </strong>
            <button
              onClick={() => {
                const next = items.filter((_, j) => j !== i)
                setItems(next)
                onChange(next)
              }}
              className="bg-transparent border-none cursor-pointer text-red-500"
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
        className="px-3 py-1.5 text-sm border border-dashed border-slate-400 rounded-lg bg-transparent cursor-pointer text-slate-500"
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
    <div className="mb-2">
      <label className="block text-xs font-medium text-slate-600 mb-1 capitalize">{label}</label>
      <Editor value={value} onChange={onChange} options={options} />
    </div>
  )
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
  heroCentered: [
    { key: 'title', label: 'Title', type: 'text' },
    { key: 'subtitle', label: 'Subtitle', type: 'text' },
  ],
  heroSplit: [
    { key: 'title', label: 'Title', type: 'text' },
    { key: 'subtitle', label: 'Subtitle', type: 'text' },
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
      <div className="w-[300px] border-l border-slate-200 bg-white flex items-center justify-center text-slate-400 text-sm">
        Select a widget to edit
      </div>
    )
  }

  const fields = WIDGET_FIELDS[widget.type] || []

  return (
    <div className="w-[300px] border-l border-slate-200 bg-white overflow-auto">
      <div className="p-4 border-b border-slate-200">
        <h3 className="m-0 text-sm font-semibold capitalize">
          {widget.type} Properties
        </h3>
      </div>
      <div className="p-4 flex flex-col gap-1">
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
