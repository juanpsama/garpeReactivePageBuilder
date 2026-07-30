import { useBuilderStore } from '../store/useBuilderStore'

const FONTS = [
  'Inter', 'Roboto', 'Open Sans', 'Lato', 'Montserrat', 'Poppins',
  'Playfair Display', 'Merriweather', 'Source Sans Pro', 'Oswald',
  'Raleway', 'Nunito', 'Ubuntu', 'PT Sans',
]

const inputClass = "w-full px-2.5 py-2 rounded-md border border-slate-200 text-sm"

export default function ThemeEditor() {
  const theme = useBuilderStore((s) => s.theme)
  const setTheme = useBuilderStore((s) => s.setTheme)

  return (
    <div className="p-4">
      <h3 className="m-0 mb-4 text-sm font-semibold text-slate-500 uppercase tracking-wide">
        Theme
      </h3>

      <div className="flex flex-col gap-3">
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Font</label>
          <select
            value={theme.font || 'Inter'}
            onChange={(e) => setTheme({ font: e.target.value })}
            className={inputClass}
          >
            {FONTS.map((f) => (
              <option key={f} value={f}>{f}</option>
            ))}
          </select>
        </div>

        <ColorField label="Primary" value={theme.primary} onChange={(v) => setTheme({ primary: v })} />
        <ColorField label="Secondary" value={theme.secondary} onChange={(v) => setTheme({ secondary: v })} />
        <ColorField label="Background" value={theme.background} onChange={(v) => setTheme({ background: v })} />
        <ColorField label="Text" value={theme.text} onChange={(v) => setTheme({ text: v })} />

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Border Radius</label>
          <input
            type="number"
            value={theme.radius ?? 12}
            onChange={(e) => setTheme({ radius: Number(e.target.value) })}
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Spacing</label>
          <input
            type="number"
            value={theme.spacing ?? 16}
            onChange={(e) => setTheme({ spacing: Number(e.target.value) })}
            className={inputClass}
          />
        </div>
      </div>
    </div>
  )
}

function ColorField({ label, value, onChange }) {
  return (
    <div>
      <label className="block text-xs font-medium text-slate-600 mb-1">{label}</label>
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
    </div>
  )
}
