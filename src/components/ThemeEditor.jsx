import { useBuilderStore } from '../store/useBuilderStore'

const FONTS = [
  'Inter', 'Roboto', 'Open Sans', 'Lato', 'Montserrat', 'Poppins',
  'Playfair Display', 'Merriweather', 'Source Sans Pro', 'Oswald',
  'Raleway', 'Nunito', 'Ubuntu', 'PT Sans',
]

export default function ThemeEditor() {
  const theme = useBuilderStore((s) => s.theme)
  const setTheme = useBuilderStore((s) => s.setTheme)

  const inputStyle = {
    width: '100%',
    padding: '8px 10px',
    borderRadius: 6,
    border: '1px solid #e2e8f0',
    fontSize: '0.85rem',
    fontFamily: 'inherit',
    boxSizing: 'border-box',
  }

  return (
    <div style={{ padding: 16 }}>
      <h3 style={{ margin: '0 0 16px', fontSize: '0.875rem', fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
        Theme
      </h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 500, color: '#475569', marginBottom: 4 }}>Font</label>
          <select
            value={theme.font || 'Inter'}
            onChange={(e) => setTheme({ font: e.target.value })}
            style={inputStyle}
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
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 500, color: '#475569', marginBottom: 4 }}>Border Radius</label>
          <input
            type="number"
            value={theme.radius ?? 12}
            onChange={(e) => setTheme({ radius: Number(e.target.value) })}
            style={inputStyle}
          />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 500, color: '#475569', marginBottom: 4 }}>Spacing</label>
          <input
            type="number"
            value={theme.spacing ?? 16}
            onChange={(e) => setTheme({ spacing: Number(e.target.value) })}
            style={inputStyle}
          />
        </div>
      </div>
    </div>
  )
}

function ColorField({ label, value, onChange }) {
  return (
    <div>
      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 500, color: '#475569', marginBottom: 4 }}>{label}</label>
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
    </div>
  )
}
