import { useDraggable } from '@dnd-kit/core'

const WIDGET_TYPES = [
  { type: 'navbar', label: 'Navbar', icon: '≡' },
  { type: 'hero', label: 'Hero', icon: '★' },
  { type: 'heroCentered', label: 'Hero Centered', icon: '⊛' },
  { type: 'heroSplit', label: 'Hero Split', icon: '⊞' },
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
      className="px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 cursor-grab flex items-center gap-2 text-sm font-medium transition-all duration-150 select-none hover:border-blue-500 hover:bg-blue-50"
      style={{ opacity: isDragging ? 0.5 : 1 }}
    >
      <span className="text-base w-5 text-center">{icon}</span>
      {label}
    </div>
  )
}

export default function WidgetLibrary() {
  return (
    <div className="p-4">
      <h3 className="m-0 mb-3 text-sm font-semibold text-slate-500 uppercase tracking-wide">
        Widgets
      </h3>
      <div className="flex flex-col gap-1.5">
        {WIDGET_TYPES.map((w) => (
          <DraggableItem key={w.type} {...w} />
        ))}
      </div>
    </div>
  )
}
