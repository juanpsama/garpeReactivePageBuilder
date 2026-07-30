import { useState } from 'react'
import WidgetLibrary from './WidgetLibrary'
import ThemeEditor from './ThemeEditor'

export default function Sidebar() {
  const [tab, setTab] = useState('widgets')

  return (
    <div className="w-[280px] border-r border-slate-200 bg-white flex flex-col overflow-hidden">
      <div className="flex border-b border-slate-200">
        <button
          onClick={() => setTab('widgets')}
          className="flex-1 px-2 py-3 border-none font-semibold text-sm cursor-pointer transition-all duration-150"
          style={{
            background: tab === 'widgets' ? '#eff6ff' : '#fff',
            color: tab === 'widgets' ? '#2563eb' : '#64748b',
            borderBottom: tab === 'widgets' ? '2px solid #2563eb' : '2px solid transparent',
          }}
        >
          Widgets
        </button>
        <button
          onClick={() => setTab('theme')}
          className="flex-1 px-2 py-3 border-none font-semibold text-sm cursor-pointer transition-all duration-150"
          style={{
            background: tab === 'theme' ? '#eff6ff' : '#fff',
            color: tab === 'theme' ? '#2563eb' : '#64748b',
            borderBottom: tab === 'theme' ? '2px solid #2563eb' : '2px solid transparent',
          }}
        >
          Theme
        </button>
      </div>
      <div className="flex-1 overflow-auto">
        {tab === 'widgets' ? <WidgetLibrary /> : <ThemeEditor />}
      </div>
    </div>
  )
}
