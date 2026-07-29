const widgetImportMap = {
  navbar: 'Navbar', hero: 'Hero', button: 'Button', card: 'Card', image: 'Image',
  text: 'Text', heading: 'Heading', footer: 'Footer', columns: 'Columns',
  spacer: 'Spacer', divider: 'Divider', gallery: 'Gallery', testimonials: 'Testimonials',
  pricing: 'Pricing', features: 'Features', contactForm: 'ContactForm', faq: 'Faq',
  logoCloud: 'LogoCloud', video: 'Video', iconList: 'IconList', flex: 'Flex',
}

function renderPropValue(key, val) {
  if (Array.isArray(val)) return `${key}={${JSON.stringify(val)}}`
  if (typeof val === 'object' && val !== null) return `${key}={${JSON.stringify(val)}}`
  if (typeof val === 'string') return `${key}="${val}"`
  return `${key}={${val}}`
}

function renderWidget(w) {
  const name = widgetImportMap[w.type]
  const props = Object.entries(w.props || {}).map(([k, v]) => renderPropValue(k, v)).join(' ')
  return `      <${name} ${props} />`
}

function renderPage(page) {
  return page.widgets.map(renderWidget).join('\n')
}

export function generateJSX(config) {
  const { theme, pages } = config

  const allWidgets = new Set()
  pages.forEach((p) => p.widgets.forEach((w) => allWidgets.add(w.type)))
  const imports = []
  allWidgets.forEach((type) => {
    const name = widgetImportMap[type]
    if (name) imports.push(`import ${name} from "./widgets/${name}"`)
  })

  return [
    'import React from "react"',
    imports.join('\n'),
    '',
    'export default function App() {',
    '  return (',
    '    <div>',
    pages.map(renderPage).join('\n'),
    '    </div>',
    '  )',
    '}',
    '',
  ].join('\n')
}

export function generateWidgetFile(type) {
  const name = type.charAt(0).toUpperCase() + type.slice(1)
  return `import React from "react"

export default function ${name}(props) {
  return (
    <div>
      {/* ${type} widget */}
    </div>
  )
}
`
}
