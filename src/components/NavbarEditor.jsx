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
    <div className="h-[52px] border-b border-slate-200 bg-white flex items-center px-4 gap-4 shrink-0">
      <span className="font-bold text-base text-slate-800 mr-2">
        Page Builder
      </span>

      <div className="flex gap-1 items-center">
        {pages.map((page, i) => (
          <div key={page.id} className="flex items-center gap-1">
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
                className="bg-transparent border-none cursor-pointer text-slate-400 text-xs p-0.5"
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

      <div className="flex-1" />

      <div className="flex gap-1">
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

      <div className="relative">
        <button
          onClick={() => setImportMenuOpen(!importMenuOpen)}
          style={btnStyle(false)}
        >
          ⚙
        </button>
        {importMenuOpen && (
          <div
            className="absolute top-full right-0 bg-white border border-slate-200 rounded-lg shadow-lg z-50 min-w-[180px] overflow-hidden"
            onMouseLeave={() => setImportMenuOpen(false)}
          >
            <MenuItem label="Save JSON" onClick={() => { handleSave(); setImportMenuOpen(false) }} />
            <MenuItem label="Load JSON" onClick={() => { handleLoad(); setImportMenuOpen(false) }} />
            <MenuItem label="Export Project" onClick={() => { onExport(); setImportMenuOpen(false) }} />
            <div className="border-t border-slate-200" />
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
      className="block w-full px-4 py-2.5 border-none bg-transparent text-left cursor-pointer text-sm text-slate-800 hover:bg-slate-100"
    >
      {label}
    </button>
  )
}
