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
    outline: isSelected ? '2px solid #2563eb' : '2px solid transparent',
    outlineOffset: -2,
  }

  const Comp = widgetComponents[widget.type]
  if (!Comp) return null

  return (
    <div
      ref={setNodeRef}
      className="relative rounded cursor-pointer min-h-[20px]"
      style={style}
      onClick={(e) => {
        e.stopPropagation()
        onClick(widget.id)
      }}
    >
      <div {...attributes} {...listeners} className="cursor-grab p-1 absolute -top-6 left-0 z-[999] bg-blue-600 text-white rounded-t-md text-xs font-semibold items-center gap-1.5 whitespace-nowrap" style={{ display: isSelected ? 'flex' : 'none' }}>
        <span>⠿</span>
        {widget.type}
        <span className="cursor-pointer ml-1" onClick={(e) => { e.stopPropagation(); onDuplicate(widget.id) }}>⧉</span>
        <span className="cursor-pointer ml-0.5" onClick={(e) => { e.stopPropagation(); onRemove(widget.id) }}>✕</span>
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
      <div className="flex-1 flex items-center justify-center text-slate-400">
        Add a page to get started
      </div>
    )
  }

  const widths = { desktop: '100%', tablet: '768px', mobile: '375px' }
  const canvasWidth = previewMode ? widths[responsiveMode] : '100%'

  const topLevelWidgets = selectedPage.widgets.filter((w) => !w.parentId)

  return (
    <div
      className="flex-1 overflow-auto bg-slate-100 flex justify-center"
      style={{ padding: previewMode ? '24px 0' : 0 }}
    >
      <div
        className="min-h-full"
        style={{
          width: canvasWidth,
          background: theme.background,
          fontFamily: theme.font ? `"${theme.font}", sans-serif` : 'inherit',
          transition: 'width 0.3s',
          boxShadow: previewMode ? '0 0 20px rgba(0,0,0,0.1)' : 'none',
        }}
      >
        <div ref={setNodeRef} className="min-h-[400px]" style={{ padding: previewMode ? 0 : '48px 48px 8px' }}>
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
            <div className="flex items-center justify-center h-[200px] text-slate-400 border-2 border-dashed border-slate-300 rounded-lg m-2">
              Drag widgets here
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
