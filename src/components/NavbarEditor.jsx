import { useBuilderStore } from '../store/useBuilderStore'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function NavbarEditor({ onExport }) {
  const navigate = useNavigate()
  const pages = useBuilderStore((s) => s.pages)
  const selectedPage = useBuilderStore((s) => s.selectedPage)
  const selectPage = useBuilderStore((s) => s.selectPage)
  const addPage = useBuilderStore((s) => s.addPage)
  const removePage = useBuilderStore((s) => s.removePage)
  const previewMode = useBuilderStore((s) => s.previewMode)
  const togglePreview = useBuilderStore((s) => s.togglePreview)
  const responsiveMode = useBuilderStore((s) => s.responsiveMode)
  const setResponsiveMode = useBuilderStore((s) => s.setResponsiveMode)
  const getConfig = useBuilderStore((s) => s.getConfig)
  const loadConfig = useBuilderStore((s) => s.loadConfig)
  const reset = useBuilderStore((s) => s.reset)

  const [importMenuOpen, setImportMenuOpen] = useState(false)

  const handleSave = () => {
    const config = getConfig()
    const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'page-config.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleLoad = () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.json'
    input.onchange = (e) => {
      const file = e.target.files[0]
      if (!file) return
      const reader = new FileReader()
      reader.onload = (event) => {
        try {
          const config = JSON.parse(event.target.result)
          loadConfig(config)
        } catch (err) {
          alert('Invalid JSON file')
        }
      }
      reader.readAsText(file)
    }
    input.click()
  }

  const btnStyle = (active) => ({
    padding: '6px 12px',
    border: '1px solid #e2e8f0',
    background: active ? '#eff6ff' : '#fff',
    color: active ? '#2563eb' : '#64748b',
    borderRadius: 6,
    cursor: 'pointer',
    fontSize: '0.8rem',
    fontWeight: 500,
    transition: 'all 0.15s',
  })

  return (
    <div
      style={{
        height: 52,
        borderBottom: '1px solid #e2e8f0',
        background: '#fff',
        display: 'flex',
        alignItems: 'center',
        padding: '0 16px',
        gap: 16,
        flexShrink: 0,
      }}
    >
      <span style={{ fontWeight: 700, fontSize: '1rem', color: '#1e293b', marginRight: 8 }}>
        Page Builder
      </span>

      <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
        {pages.map((page, i) => (
          <div key={page.id} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <button
              onClick={() => selectPage(i)}
              style={{
                ...btnStyle(selectedPage === i),
                padding: '6px 10px',
              }}
            >
              {page.name}
            </button>
            {pages.length > 1 && (
              <button
                onClick={() => removePage(i)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#94a3b8',
                  fontSize: '0.75rem',
                  padding: 2,
                }}
              >
                ✕
              </button>
            )}
          </div>
        ))}
        <button
          onClick={() => addPage(`Page ${pages.length + 1}`)}
          style={{
            ...btnStyle(false),
            padding: '6px 8px',
            fontSize: '0.85rem',
          }}
        >
          +
        </button>
      </div>

      <div style={{ flex: 1 }} />

      <div style={{ display: 'flex', gap: 4 }}>
        <button
          onClick={() => setResponsiveMode('desktop')}
          style={btnStyle(responsiveMode === 'desktop')}
          title="Desktop"
        >
          🖥
        </button>
        <button
          onClick={() => setResponsiveMode('tablet')}
          style={btnStyle(responsiveMode === 'tablet')}
          title="Tablet"
        >
          📱
        </button>
        <button
          onClick={() => setResponsiveMode('mobile')}
          style={btnStyle(responsiveMode === 'mobile')}
          title="Mobile"
        >
          📲
        </button>
      </div>

      <button
        onClick={togglePreview}
        style={{
          ...btnStyle(previewMode),
          background: previewMode ? '#2563eb' : '#fff',
          color: previewMode ? '#fff' : '#64748b',
        }}
      >
        {previewMode ? 'Edit' : 'Preview'}
      </button>

      <button
        onClick={() => navigate('/preview')}
        style={{
          ...btnStyle(false),
          background: '#2563eb',
          color: '#fff',
          border: '1px solid #2563eb',
        }}
      >
        Full Preview
      </button>

      <div style={{ position: 'relative' }}>
        <button
          onClick={() => setImportMenuOpen(!importMenuOpen)}
          style={btnStyle(false)}
        >
          ⚙
        </button>
        {importMenuOpen && (
          <div
            style={{
              position: 'absolute',
              top: '100%',
              right: 0,
              background: '#fff',
              border: '1px solid #e2e8f0',
              borderRadius: 8,
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              zIndex: 100,
              minWidth: 180,
              overflow: 'hidden',
            }}
            onMouseLeave={() => setImportMenuOpen(false)}
          >
            <MenuItem label="Save JSON" onClick={() => { handleSave(); setImportMenuOpen(false) }} />
            <MenuItem label="Load JSON" onClick={() => { handleLoad(); setImportMenuOpen(false) }} />
            <MenuItem label="Export Project" onClick={() => { onExport(); setImportMenuOpen(false) }} />
            <div style={{ borderTop: '1px solid #e2e8f0' }} />
            <MenuItem label="Reset" onClick={() => { reset(); setImportMenuOpen(false) }} />
          </div>
        )}
      </div>
    </div>
  )
}

function MenuItem({ label, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'block',
        width: '100%',
        padding: '10px 16px',
        border: 'none',
        background: 'none',
        textAlign: 'left',
        cursor: 'pointer',
        fontSize: '0.85rem',
        color: '#1e293b',
        transition: 'background 0.1s',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.background = '#f1f5f9')}
      onMouseLeave={(e) => (e.currentTarget.style.background = 'none')}
    >
      {label}
    </button>
  )
}
