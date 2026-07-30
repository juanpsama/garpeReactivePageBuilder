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
    return <div className="p-10 text-center text-slate-400">No page found</div>
  }

  const topLevel = page.widgets.filter((w) => !w.parentId)

  return (
    <DndContext>
      <div
        className="min-h-screen relative"
        style={{
          fontFamily: theme.font ? `"${theme.font}", sans-serif` : 'inherit',
          background: theme.background,
        }}
      >
        <div className="fixed top-0 left-0 right-0 z-50 bg-slate-800 text-white px-4 py-2 flex items-center gap-3 text-sm">
          <span className="font-semibold">Preview</span>
          <span className="opacity-60">—</span>
          <span className="opacity-70">{page.name}</span>
          <div className="flex-1" />
          <button
            onClick={() => navigate('/')}
            className="bg-slate-600 text-white border-none px-3.5 py-1.5 rounded-md cursor-pointer font-medium text-xs"
          >
            Back to Editor
          </button>
        </div>
        <div className="pt-11 px-40 pb-12">
          {topLevel.map((w) => (
            <PreviewWidget key={w.id} widget={w} />
          ))}
          {topLevel.length === 0 && (
            <div className="p-15 text-center text-slate-400">
              No widgets on this page
            </div>
          )}
        </div>
      </div>
    </DndContext>
  )
}
