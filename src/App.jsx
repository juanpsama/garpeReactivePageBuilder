import { useState } from 'react'
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import { arrayMove } from '@dnd-kit/sortable'
import NavbarEditor from './components/NavbarEditor'
import Sidebar from './components/Sidebar'
import Canvas from './components/Canvas'
import PropertyPanel from './components/PropertyPanel'
import { useBuilderStore } from './store/useBuilderStore'
import { exportZip } from './generators/zipExporter'

function DragOverlayContent({ type }) {
  const typeLabels = {
    navbar: '≡ Navbar', hero: '★ Hero', heroCentered: '⊛ Hero Centered', heroSplit: '⊞ Hero Split', heading: 'H Heading', text: 'T Text',
    button: '▢ Button', card: '▦ Card', image: '🖼 Image', gallery: '⊞ Gallery',
    container: '▭ Container',     columns: '∥ Columns', flex: '⊞ Flex', footer: '⎵ Footer',
    spacer: '↕ Spacer', divider: '— Divider', testimonials: '💬 Testimonials',
    pricing: '💰 Pricing', features: '⚡ Features', contactForm: '✉ Contact',
    faq: '? FAQ', logoCloud: '◎ Logos', video: '▶ Video', iconList: '✓ List',
  }
  return (
    <div
      style={{
        padding: '8px 16px',
        background: '#2563eb',
        color: '#fff',
        borderRadius: 8,
        fontSize: '0.9rem',
        fontWeight: 600,
        boxShadow: '0 4px 12px rgba(37,99,235,0.3)',
      }}
    >
      {typeLabels[type] || type}
    </div>
  )
}

const COLUMN_CHILD_RE = /^column-child-(.+)-(\d+)$/
const FLEX_CHILD_RE = /^flex-child-(.+)$/

export default function App() {
  const [activeId, setActiveId] = useState(null)
  const [activeType, setActiveType] = useState(null)

  const addWidget = useBuilderStore((s) => s.addWidget)
  const addChildWidget = useBuilderStore((s) => s.addChildWidget)
  const selectedPage = useBuilderStore((s) => s.selectedPage)
  const reorderWidgets = useBuilderStore((s) => s.reorderWidgets)
  const pages = useBuilderStore((s) => s.pages)
  const getConfig = useBuilderStore((s) => s.getConfig)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    })
  )

  function handleDragStart(event) {
    const { active } = event
    const id = String(active.id)
    if (id.startsWith('widget-')) {
      setActiveType(active.data.current?.type)
    }
    setActiveId(id)
  }

  function handleDragEnd(event) {
    const { active, over } = event
    setActiveId(null)
    setActiveType(null)

    if (!over) return

    const activeIdStr = String(active.id)
    const overIdStr = String(over.id)

    if (activeIdStr.startsWith('widget-')) {
      const type = active.data.current?.type
      if (!type) return

      const colMatch = overIdStr.match(COLUMN_CHILD_RE)
      if (colMatch) {
        const [, parentId, colIndex] = colMatch
        addChildWidget(parentId, type, Number(colIndex))
        return
      }

      const flexMatch = overIdStr.match(FLEX_CHILD_RE)
      if (flexMatch) {
        const [, parentId] = flexMatch
        addChildWidget(parentId, type)
        return
      }

      const page = pages[selectedPage]
      if (!page) return
      let dropIndex = page.widgets.filter((w) => !w.parentId).length
      if (overIdStr !== 'canvas') {
        const overIndex = page.widgets.findIndex((w) => w.id === overIdStr)
        if (overIndex !== -1) dropIndex = overIndex
      }
      addWidget(type, selectedPage, dropIndex)
      return
    }

    if (activeIdStr !== overIdStr) {
      const page = pages[selectedPage]
      if (!page) return
      const oldIndex = page.widgets.findIndex((w) => w.id === activeIdStr)
      const newIndex = page.widgets.findIndex((w) => w.id === overIdStr)
      if (oldIndex !== -1 && newIndex !== -1) {
        reorderWidgets(selectedPage, oldIndex, newIndex)
      }
    }
  }

  function handleDragCancel() {
    setActiveId(null)
    setActiveType(null)
  }

  async function handleExport() {
    const config = getConfig()
    await exportZip(config)
  }

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
        <NavbarEditor onExport={handleExport} />
        <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
          <Sidebar />
          <Canvas />
          <PropertyPanel />
        </div>
      </div>
      <DragOverlay>
        {activeId && activeType ? <DragOverlayContent type={activeType} /> : null}
      </DragOverlay>
    </DndContext>
  )
}
