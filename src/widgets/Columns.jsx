import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { useBuilderStore } from '../store/useBuilderStore'
import * as Widgets from '../widgets'

const widgetComponents = {
  navbar: Widgets.Navbar, hero: Widgets.Hero, button: Widgets.Button,
  card: Widgets.Card, image: Widgets.ImageWidget, text: Widgets.TextWidget,
  heading: Widgets.Heading, container: Widgets.Container, footer: Widgets.Footer,
  columns: Widgets.Columns, spacer: Widgets.Spacer, divider: Widgets.Divider,
  gallery: Widgets.Gallery, testimonials: Widgets.Testimonials,
  pricing: Widgets.Pricing, features: Widgets.Features,
  contactForm: Widgets.ContactForm, faq: Widgets.Faq,
  logoCloud: Widgets.LogoCloud, video: Widgets.Video, iconList: Widgets.IconList,
}

function ColumnChild({ widget, isSelected, onClick, onRemove }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: widget.id,
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    outline: isSelected ? '2px solid #2563eb' : '2px solid transparent',
    outlineOffset: -2,
    borderRadius: 4,
    cursor: 'pointer',
  }

  const Comp = widgetComponents[widget.type]
  if (!Comp) return null

  return (
    <div
      ref={setNodeRef}
      style={style}
      onClick={(e) => { e.stopPropagation(); onClick(widget.id) }}
    >
      <div {...attributes} {...listeners} style={{
        cursor: 'grab', padding: '2px 6px', position: 'absolute', top: -20, left: 0,
        zIndex: 999, background: '#2563eb', color: '#fff', borderRadius: '4px 4px 0 0',
        fontSize: '0.65rem', fontWeight: 600, display: isSelected ? 'flex' : 'none',
        alignItems: 'center', gap: 4, whiteSpace: 'nowrap',
      }}>
        <span>⠿</span>
        {widget.type}
        <span style={{ cursor: 'pointer', marginLeft: 2 }} onClick={(e) => { e.stopPropagation(); onRemove(widget.id) }}>✕</span>
      </div>
      <Comp {...widget.props} />
    </div>
  )
}

function ColumnCell({ colIndex, parentId, children }) {
  const selectedWidget = useBuilderStore((s) => s.selectedWidget)
  const selectWidget = useBuilderStore((s) => s.selectWidget)
  const removeWidget = useBuilderStore((s) => s.removeWidget)
  const addChildWidget = useBuilderStore((s) => s.addChildWidget)

  const droppableId = `column-child-${parentId}-${colIndex}`
  const { setNodeRef, isOver } = useDroppable({ id: droppableId })

  return (
    <div
      ref={setNodeRef}
      style={{
        background: isOver ? '#dbeafe' : '#f1f5f9',
        borderRadius: 8,
        minHeight: 60,
        padding: 8,
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
        border: isOver ? '2px dashed #2563eb' : '2px dashed transparent',
        transition: 'all 0.15s',
      }}
      onClick={(e) => e.stopPropagation()}
    >
      {children.length === 0 && (
        <div style={{ color: '#94a3b8', fontSize: '0.8rem', textAlign: 'center', padding: 16 }}>
          Drop widgets here
        </div>
      )}
      <SortableContext items={children.map((w) => w.id)} strategy={verticalListSortingStrategy}>
        {children.map((child) => (
          <ColumnChild
            key={child.id}
            widget={child}
            isSelected={selectedWidget === child.id}
            onClick={selectWidget}
            onRemove={removeWidget}
          />
        ))}
      </SortableContext>
    </div>
  )
}

export default function Columns({ id, columns, gap, bgColor }) {
  const pages = useBuilderStore((s) => s.pages)
  const selectedPage = useBuilderStore((s) => s.selectedPage)
  const page = pages[selectedPage]
  const children = id && page ? page.widgets.filter((w) => w.parentId === id) : []
  const colCount = columns || 2

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${colCount}, 1fr)`,
        gap: gap || 24,
        width: '100%',
        background: bgColor || 'transparent',
        padding: 16,
        borderRadius: 8,
      }}
    >
      {Array.from({ length: colCount }).map((_, colIndex) => (
        <ColumnCell
          key={colIndex}
          colIndex={colIndex}
          parentId={id}
          children={children.filter((c) => (c.column ?? 0) === colIndex)}
        />
      ))}
    </div>
  )
}
