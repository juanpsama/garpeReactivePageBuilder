import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { useBuilderStore } from '../store/useBuilderStore'
import Navbar from './Navbar'
import Hero from './Hero'
import Button from './Button'
import Card from './Card'
import ImageWidget from './Image'
import TextWidget from './Text'
import Heading from './Heading'
import Container from './Container'
import Footer from './Footer'
import Columns from './Columns'
import Spacer from './Spacer'
import Divider from './Divider'
import Gallery from './Gallery'
import Testimonials from './Testimonials'
import Pricing from './Pricing'
import Features from './Features'
import ContactForm from './ContactForm'
import Faq from './Faq'
import LogoCloud from './LogoCloud'
import Video from './Video'
import IconList from './IconList'

const widgetComponents = {
  navbar: Navbar, hero: Hero, button: Button, card: Card, image: ImageWidget,
  text: TextWidget, heading: Heading, container: Container, footer: Footer,
  columns: Columns, spacer: Spacer, divider: Divider, gallery: Gallery,
  testimonials: Testimonials, pricing: Pricing, features: Features,
  contactForm: ContactForm, faq: Faq, logoCloud: LogoCloud, video: Video,
  iconList: IconList,
}

function FlexChild({ widget, isSelected, onClick, onRemove }) {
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

export default function Flex({ id, direction, wrap, justify, align, gap, padding, bgColor }) {
  const selectedWidget = useBuilderStore((s) => s.selectedWidget)
  const selectWidget = useBuilderStore((s) => s.selectWidget)
  const removeWidget = useBuilderStore((s) => s.removeWidget)
  const pages = useBuilderStore((s) => s.pages)
  const selectedPage = useBuilderStore((s) => s.selectedPage)
  const page = pages[selectedPage]

  const children = id && page ? page.widgets.filter((w) => w.parentId === id) : []

  const droppableId = `flex-child-${id}`
  const { setNodeRef, isOver } = useDroppable({ id: droppableId })

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: direction || 'row',
        flexWrap: wrap || 'wrap',
        justifyContent: justify || 'flex-start',
        alignItems: align || 'stretch',
        gap: gap || 16,
        padding: padding || 16,
        background: bgColor || 'transparent',
        borderRadius: 8,
        minHeight: children.length === 0 ? 80 : 'auto',
        transition: 'all 0.15s',
        outline: isOver ? '2px dashed #2563eb' : '2px solid transparent',
        outlineOffset: -1,
      }}
    >
      {children.length === 0 && (
        <div
          ref={setNodeRef}
          style={{
            color: '#94a3b8', fontSize: '0.8rem', textAlign: 'center',
            padding: 24, width: '100%', alignSelf: 'center',
          }}
        >
          Drop widgets here
        </div>
      )}
      {children.length > 0 && (
        <div ref={setNodeRef} style={{ display: 'contents' }}>
          <SortableContext items={children.map((w) => w.id)} strategy={verticalListSortingStrategy}>
            {children.map((child) => (
              <FlexChild
                key={child.id}
                widget={child}
                isSelected={selectedWidget === child.id}
                onClick={selectWidget}
                onRemove={removeWidget}
              />
            ))}
          </SortableContext>
        </div>
      )}
    </div>
  )
}
