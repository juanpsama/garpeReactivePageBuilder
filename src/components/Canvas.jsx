import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { useBuilderStore } from '../store/useBuilderStore'
import * as Widgets from '../widgets'

const widgetComponents = {
  navbar: Widgets.Navbar,
  hero: Widgets.Hero,
  heroCentered: Widgets.HeroCentered,
  heroSplit: Widgets.HeroSplit,
  button: Widgets.Button,
  card: Widgets.Card,
  image: Widgets.ImageWidget,
  text: Widgets.TextWidget,
  heading: Widgets.Heading,
  container: Widgets.Container,
  footer: Widgets.Footer,
  columns: Widgets.Columns,
  flex: Widgets.Flex,
  spacer: Widgets.Spacer,
  divider: Widgets.Divider,
  gallery: Widgets.Gallery,
  testimonials: Widgets.Testimonials,
  pricing: Widgets.Pricing,
  features: Widgets.Features,
  contactForm: Widgets.ContactForm,
  faq: Widgets.Faq,
  logoCloud: Widgets.LogoCloud,
  video: Widgets.Video,
  iconList: Widgets.IconList,
}

function SortableWidget({ widget, isSelected, onClick, onRemove, onDuplicate }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: widget.id,
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    position: 'relative',
    outline: isSelected ? '2px solid #2563eb' : '2px solid transparent',
    outlineOffset: -2,
    borderRadius: 4,
    cursor: 'pointer',
    minHeight: 20,
  }

  const Comp = widgetComponents[widget.type]
  if (!Comp) return null

  return (
    <div
      ref={setNodeRef}
      style={style}
      onClick={(e) => {
        e.stopPropagation()
        onClick(widget.id)
      }}
    >
      <div {...attributes} {...listeners} style={{
        cursor: 'grab', padding: 4, position: 'absolute', top: -24, left: 0,
        zIndex: 999, background: '#2563eb', color: '#fff', borderRadius: '4px 4px 0 0',
        fontSize: '0.7rem', fontWeight: 600, display: isSelected ? 'flex' : 'none',
        alignItems: 'center', gap: 6, whiteSpace: 'nowrap',
      }}>
        <span>⠿</span>
        {widget.type}
        <span style={{ cursor: 'pointer', marginLeft: 4 }} onClick={(e) => { e.stopPropagation(); onDuplicate(widget.id) }}>⧉</span>
        <span style={{ cursor: 'pointer', marginLeft: 2 }} onClick={(e) => { e.stopPropagation(); onRemove(widget.id) }}>✕</span>
      </div>
      <Comp {...widget.props} id={widget.id} />
    </div>
  )
}

export default function Canvas() {
  const selectedPage = useBuilderStore((s) => s.pages[s.selectedPage])
  const selectedWidget = useBuilderStore((s) => s.selectedWidget)
  const selectWidget = useBuilderStore((s) => s.selectWidget)
  const removeWidget = useBuilderStore((s) => s.removeWidget)
  const duplicateWidget = useBuilderStore((s) => s.duplicateWidget)
  const responsiveMode = useBuilderStore((s) => s.responsiveMode)
  const theme = useBuilderStore((s) => s.theme)
  const previewMode = useBuilderStore((s) => s.previewMode)

  const { setNodeRef } = useDroppable({ id: 'canvas' })

  if (!selectedPage) {
    return (
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8' }}>
        Add a page to get started
      </div>
    )
  }

  const widths = { desktop: '100%', tablet: '768px', mobile: '375px' }
  const canvasWidth = previewMode ? widths[responsiveMode] : '100%'

  const topLevelWidgets = selectedPage.widgets.filter((w) => !w.parentId)

  return (
    <div
      style={{
        flex: 1,
        overflow: 'auto',
        background: '#f1f5f9',
        display: 'flex',
        justifyContent: 'center',
        padding: previewMode ? '24px 0' : 0,
      }}
    >
      <div
        style={{
          width: canvasWidth,
          minHeight: '100%',
          background: theme.background,
          fontFamily: theme.font ? `"${theme.font}", sans-serif` : 'inherit',
          transition: 'width 0.3s',
          boxShadow: previewMode ? '0 0 20px rgba(0,0,0,0.1)' : 'none',
        }}
      >
        <div ref={setNodeRef} style={{ minHeight: 400, padding: previewMode ? 0 : '48px 48px 8px' }}>
          <SortableContext
            items={topLevelWidgets.map((w) => w.id)}
            strategy={verticalListSortingStrategy}
          >
            {topLevelWidgets.map((widget) => (
              <SortableWidget
                key={widget.id}
                widget={widget}
                isSelected={selectedWidget === widget.id}
                onClick={selectWidget}
                onRemove={removeWidget}
                onDuplicate={duplicateWidget}
              />
            ))}
          </SortableContext>
          {topLevelWidgets.length === 0 && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: 200,
                color: '#94a3b8',
                border: '2px dashed #cbd5e1',
                borderRadius: 8,
                margin: 8,
              }}
            >
              Drag widgets here
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
