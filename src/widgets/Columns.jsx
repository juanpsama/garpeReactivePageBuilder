import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { useBuilderStore } from '../store/useBuilderStore'
import * as Widgets from '../widgets'

const widgetComponents = {
  navbar: Widgets.Navbar, hero: Widgets.Hero, heroCentered: Widgets.HeroCentered, heroSplit: Widgets.HeroSplit, button: Widgets.Button,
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
  }

  const Comp = widgetComponents[widget.type]
  if (!Comp) return null

  return (
    <div
      ref={setNodeRef}
      className="rounded cursor-pointer"
      style={style}
      onClick={(e) => { e.stopPropagation(); onClick(widget.id) }}
    >
      <div {...attributes} {...listeners} className="cursor-grab px-1.5 py-0.5 absolute -top-5 left-0 z-[999] bg-blue-600 text-white rounded-t-md text-xs font-semibold items-center gap-1 whitespace-nowrap" style={{ display: isSelected ? 'flex' : 'none' }}>
        <span>⠿</span>
        {widget.type}
        <span className="cursor-pointer ml-0.5" onClick={(e) => { e.stopPropagation(); onRemove(widget.id) }}>✕</span>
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
      className="rounded-lg min-h-15 p-2 flex flex-col gap-1 transition-all duration-150"
      style={{
        background: isOver ? '#dbeafe' : '#f1f5f9',
        border: isOver ? '2px dashed #2563eb' : '2px dashed transparent',
      }}
      onClick={(e) => e.stopPropagation()}
    >
      {children.length === 0 && (
        <div className="text-slate-400 text-xs text-center p-4">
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
      className="w-full p-4 rounded-lg"
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${colCount}, 1fr)`,
        gap: gap || 24,
        background: bgColor || 'transparent',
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
