import { useDraggable } from '@dnd-kit/core'

const WIDGET_TYPES = [
  { type: 'navbar', label: 'Navbar', icon: '≡' },
  { type: 'hero', label: 'Hero', icon: '★' },
  { type: 'heading', label: 'Heading', icon: 'H' },
  { type: 'text', label: 'Text', icon: 'T' },
  { type: 'button', label: 'Button', icon: '▢' },
  { type: 'card', label: 'Card', icon: '▦' },
  { type: 'image', label: 'Image', icon: '🖼' },
  { type: 'gallery', label: 'Gallery', icon: '⊞' },
  { type: 'container', label: 'Container', icon: '▭' },
  { type: 'columns', label: 'Columns', icon: '∥' },
  { type: 'flex', label: 'Flex', icon: '⊞' },
  { type: 'footer', label: 'Footer', icon: '⎵' },
  { type: 'spacer', label: 'Spacer', icon: '↕' },
  { type: 'divider', label: 'Divider', icon: '—' },
  { type: 'testimonials', label: 'Testimonials', icon: '💬' },
  { type: 'pricing', label: 'Pricing', icon: '💰' },
  { type: 'features', label: 'Features', icon: '⚡' },
  { type: 'contactForm', label: 'Contact Form', icon: '✉' },
  { type: 'faq', label: 'FAQ', icon: '?' },
  { type: 'logoCloud', label: 'Logo Cloud', icon: '◎' },
  { type: 'video', label: 'Video', icon: '▶' },
  { type: 'iconList', label: 'Icon List', icon: '✓' },
]

function DraggableItem({ type, label, icon }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `widget-${type}`,
    data: { type },
  })

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      style={{
        opacity: isDragging ? 0.5 : 1,
        padding: '8px 12px',
        borderRadius: 8,
        background: '#f8fafc',
        border: '1px solid #e2e8f0',
        cursor: 'grab',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        fontSize: '0.875rem',
        fontWeight: 500,
        transition: 'all 0.15s',
        userSelect: 'none',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = '#2563eb'
        e.currentTarget.style.background = '#eff6ff'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = '#e2e8f0'
        e.currentTarget.style.background = '#f8fafc'
      }}
    >
      <span style={{ fontSize: '1rem', width: 20, textAlign: 'center' }}>{icon}</span>
      {label}
    </div>
  )
}

export default function WidgetLibrary() {
  return (
    <div style={{ padding: 16 }}>
      <h3 style={{ margin: '0 0 12px', fontSize: '0.875rem', fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
        Widgets
      </h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {WIDGET_TYPES.map((w) => (
          <DraggableItem key={w.type} {...w} />
        ))}
      </div>
    </div>
  )
}
