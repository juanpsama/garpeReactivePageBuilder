import { useNavigate } from 'react-router-dom'
import { DndContext } from '@dnd-kit/core'
import { useBuilderStore } from '../store/useBuilderStore'
import * as Widgets from '../widgets'

const widgetComponents = {
  navbar: Widgets.Navbar, hero: Widgets.Hero, heroCentered: Widgets.HeroCentered, heroSplit: Widgets.HeroSplit, button: Widgets.Button,
  card: Widgets.Card, image: Widgets.ImageWidget, text: Widgets.TextWidget,
  heading: Widgets.Heading, container: Widgets.Container, footer: Widgets.Footer,
  columns: Widgets.Columns, flex: Widgets.Flex,
  spacer: Widgets.Spacer, divider: Widgets.Divider, gallery: Widgets.Gallery,
  testimonials: Widgets.Testimonials, pricing: Widgets.Pricing,
  features: Widgets.Features, contactForm: Widgets.ContactForm, faq: Widgets.Faq,
  logoCloud: Widgets.LogoCloud, video: Widgets.Video, iconList: Widgets.IconList,
}

function PreviewWidget({ widget }) {
  const Comp = widgetComponents[widget.type]
  if (!Comp) return null

  const children = widget.parentId
    ? null
    : null

  if (widget.type === 'columns' || widget.type === 'flex') {
    return <Comp {...widget.props} id={widget.id} />
  }

  return <Comp {...widget.props} />
}

export default function PreviewPage() {
  const navigate = useNavigate()
  const pages = useBuilderStore((s) => s.pages)
  const selectedPage = useBuilderStore((s) => s.selectedPage)
  const theme = useBuilderStore((s) => s.theme)

  const page = pages[selectedPage]
  if (!page) {
    return <div style={{ padding: 40, textAlign: 'center', color: '#94a3b8' }}>No page found</div>
  }

  const topLevel = page.widgets.filter((w) => !w.parentId)

  return (
    <DndContext>
      <div
        style={{
          fontFamily: theme.font ? `"${theme.font}", sans-serif` : 'inherit',
          background: theme.background,
          minHeight: '100vh',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
            background: '#1e293b', color: '#fff', padding: '8px 16px',
            display: 'flex', alignItems: 'center', gap: 12,
            fontSize: '0.875rem',
          }}
        >
          <span style={{ fontWeight: 600 }}>Preview</span>
          <span style={{ opacity: 0.6 }}>—</span>
          <span style={{ opacity: 0.7 }}>{page.name}</span>
          <div style={{ flex: 1 }} />
          <button
            onClick={() => navigate('/')}
            style={{
              background: '#475569', color: '#fff', border: 'none',
              padding: '6px 14px', borderRadius: 6, cursor: 'pointer',
              fontWeight: 500, fontSize: '0.8rem',
            }}
          >
            Back to Editor
          </button>
        </div>
        <div style={{ padding: '44px 160px 48px' }}>
          {topLevel.map((w) => (
            <PreviewWidget key={w.id} widget={w} />
          ))}
          {topLevel.length === 0 && (
            <div style={{ padding: 60, textAlign: 'center', color: '#94a3b8' }}>
              No widgets on this page
            </div>
          )}
        </div>
      </div>
    </DndContext>
  )
}
