import { useState } from 'react'
import WidgetLibrary from './WidgetLibrary'
import ThemeEditor from './ThemeEditor'

export default function Sidebar() {
  const [tab, setTab] = useState('widgets')

  return (
    <div
      style={{
        width: 280,
        borderRight: '1px solid #e2e8f0',
        background: '#fff',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      <div style={{ display: 'flex', borderBottom: '1px solid #e2e8f0' }}>
        <button
          onClick={() => setTab('widgets')}
          style={{
            flex: 1,
            padding: '12px 8px',
            border: 'none',
            background: tab === 'widgets' ? '#eff6ff' : '#fff',
            color: tab === 'widgets' ? '#2563eb' : '#64748b',
            fontWeight: 600,
            fontSize: '0.85rem',
            cursor: 'pointer',
            borderBottom: tab === 'widgets' ? '2px solid #2563eb' : '2px solid transparent',
            transition: 'all 0.15s',
          }}
        >
          Widgets
        </button>
        <button
          onClick={() => setTab('theme')}
          style={{
            flex: 1,
            padding: '12px 8px',
            border: 'none',
            background: tab === 'theme' ? '#eff6ff' : '#fff',
            color: tab === 'theme' ? '#2563eb' : '#64748b',
            fontWeight: 600,
            fontSize: '0.85rem',
            cursor: 'pointer',
            borderBottom: tab === 'theme' ? '2px solid #2563eb' : '2px solid transparent',
            transition: 'all 0.15s',
          }}
        >
          Theme
        </button>
      </div>
      <div style={{ flex: 1, overflow: 'auto' }}>
        {tab === 'widgets' ? <WidgetLibrary /> : <ThemeEditor />}
      </div>
    </div>
  )
}
