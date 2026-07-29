import JSZip from 'jszip'
import { saveAs } from 'file-saver'
import { generateJSX } from './jsxGenerator'
import { generateCSS } from './cssGenerator'

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function createPackageJson(config) {
  return JSON.stringify(
    {
      name: 'generated-page',
      private: true,
      version: '1.0.0',
      type: 'module',
      scripts: {
        dev: 'vite',
        build: 'vite build',
        preview: 'vite preview',
      },
      dependencies: {
        react: '^19.2.7',
        'react-dom': '^19.2.7',
      },
      devDependencies: {
        '@vitejs/plugin-react': '^6.0.3',
        vite: '^8.1.1',
      },
    },
    null,
    2
  )
}

function createViteConfig() {
  return `import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
`
}

function createIndexHtml(title) {
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(title)}</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
`
}

function createMainJsx() {
  return `import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
`
}

const widgetTemplates = {
  Navbar: `export default function Navbar({ logo, links, bgColor, textColor, sticky }) {
  return (
    <nav style={{
      background: bgColor || '#ffffff',
      color: textColor || '#1f2937',
      position: sticky ? 'sticky' : 'relative',
      top: 0,
      zIndex: 50,
      padding: '12px 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    }}>
      <div style={{ fontWeight: 700, fontSize: '1.25rem' }}>{logo}</div>
      <div style={{ display: 'flex', gap: 16 }}>
        {(links || []).map((link, i) => (
          <span key={i} style={{ cursor: 'pointer', opacity: 0.85 }}>{link}</span>
        ))}
      </div>
    </nav>
  )
}`,
  Hero: `export default function Hero({ title, subtitle, bgColor, textColor, align, padding, actions }) {
  return (
    <section style={{
      background: bgColor || '#f8fafc',
      color: textColor || '#1f2937',
      textAlign: align || 'center',
      padding: \`\${padding || 80}px 24px\`,
      display: 'flex',
      flexDirection: 'column',
      alignItems: align === 'center' ? 'center' : align === 'right' ? 'flex-end' : 'flex-start',
      justifyContent: 'center',
      minHeight: 300,
    }}>
      <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 800, margin: '0 0 16px', maxWidth: 720, lineHeight: 1.2 }}>{title}</h1>
      <p style={{ fontSize: '1.125rem', maxWidth: 560, opacity: 0.85, margin: '0 0 24px', lineHeight: 1.6 }}>{subtitle}</p>
      {(actions || []).length > 0 && (
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: (align || 'center') === 'center' ? 'center' : align === 'right' ? 'flex-end' : 'flex-start' }}>
          {(actions || []).map((action, i) => (
            <button key={i} style={{
              background: action.bgColor || '#2563eb',
              color: action.textColor || '#ffffff',
              padding: '12px 24px',
              borderRadius: action.radius ?? 8,
              border: (!action.bgColor || action.bgColor === 'transparent') ? \`1px solid \${textColor || '#1f2937'}\` : 'none',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '1rem',
            }}>{action.text || 'Button'}</button>
          ))}
        </div>
      )}
    </section>
  )
}`,
  Button: `export default function Button({ text, size, fullWidth, bgColor, textColor, radius }) {
  const sizes = { sm: '8px 16px', md: '12px 24px', lg: '16px 32px' }
  const fontSize = { sm: '0.875rem', md: '1rem', lg: '1.125rem' }
  return (
    <div style={{ display: 'flex', justifyContent: 'center' }}>
      <button style={{
        background: bgColor || '#2563eb',
        color: textColor || '#ffffff',
        padding: sizes[size] || sizes.md,
        borderRadius: radius || 8,
        border: 'none',
        cursor: 'pointer',
        fontWeight: 600,
        fontSize: fontSize[size] || fontSize.md,
        width: fullWidth ? '100%' : 'auto',
      }}>{text || 'Button'}</button>
    </div>
  )
}`,
  Card: `export default function Card({ title, content, bgColor, textColor, image, padding }) {
  return (
    <div style={{
      background: bgColor || '#ffffff',
      color: textColor || '#1f2937',
      borderRadius: 12,
      padding: padding || 24,
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
      overflow: 'hidden',
    }}>
      {image && <img src={image} alt={title} style={{ width: '100%', height: 180, objectFit: 'cover', borderRadius: 8, marginBottom: 12 }} />}
      <h3 style={{ margin: '0 0 8px', fontSize: '1.25rem' }}>{title}</h3>
      <p style={{ margin: 0, opacity: 0.8, lineHeight: 1.5 }}>{content}</p>
    </div>
  )
}`,
  Image: `export default function Image({ src, alt, width, height, radius }) {
  return <img src={src} alt={alt} style={{ width: width || '100%', height: height || 'auto', borderRadius: radius || 0, objectFit: 'cover', display: 'block' }} />
}`,
  Text: `export default function Text({ content, color, size, align, weight }) {
  return <p style={{ color: color || '#1f2937', fontSize: size || 16, textAlign: align || 'left', fontWeight: weight || 400, margin: 0, lineHeight: 1.6 }}>{content}</p>
}`,
  Heading: `export default function Heading({ content, level, color, align }) {
  const tags = { h1: 'h1', h2: 'h2', h3: 'h3', h4: 'h4' }
  const Tag = tags[level] || 'h2'
  const sizes = { h1: '2.5rem', h2: '2rem', h3: '1.5rem', h4: '1.25rem' }
  return <Tag style={{ color: color || '#1f2937', textAlign: align || 'left', fontSize: sizes[level] || sizes.h2, fontWeight: 700, margin: 0, lineHeight: 1.3 }}>{content}</Tag>
}`,
  Footer: `export default function Footer({ text, bgColor, textColor, links }) {
  return (
    <footer style={{ background: bgColor || '#1f2937', color: textColor || '#ffffff', padding: '32px 24px', textAlign: 'center' }}>
      <p style={{ margin: '0 0 12px', opacity: 0.85 }}>{text}</p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 16, fontSize: '0.875rem' }}>
        {(links || []).map((link, i) => <span key={i} style={{ cursor: 'pointer', opacity: 0.7 }}>{link}</span>)}
      </div>
    </footer>
  )
}`,
  Columns: `export default function Columns({ columns, gap, items }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: \`repeat(\${Math.min(columns || 2, items?.length || 1)}, 1fr)\`, gap: gap || 24, width: '100%' }}>
      {(items || []).map((item, i) => (
        <div key={i} style={{ background: item.bgColor || '#f1f5f9', padding: item.padding || 24, borderRadius: 8, minHeight: 80, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {item.content}
        </div>
      ))}
    </div>
  )
}`,
  Spacer: `export default function Spacer({ height }) { return <div style={{ height: height || 32, width: '100%' }} /> }`,
  Divider: `export default function Divider({ color, thickness }) {
  return <hr style={{ border: 'none', borderTop: \`\${thickness || 1}px solid \${color || '#e5e7eb'}\`, margin: '16px 0', width: '100%' }} />
}`,
  Gallery: `export default function Gallery({ images, columns, gap, radius }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: \`repeat(\${columns || 3}, 1fr)\`, gap: gap || 16, width: '100%' }}>
      {(images || []).map((src, i) => <img key={i} src={src} alt={\`Gallery \${i + 1}\`} style={{ width: '100%', height: 200, objectFit: 'cover', borderRadius: radius || 8 }} />)}
    </div>
  )
}`,
  Testimonials: `export default function Testimonials({ items, bgColor }) {
  return (
    <div style={{ background: bgColor || '#f8fafc', padding: '48px 24px', display: 'flex', gap: 24, flexWrap: 'wrap', justifyContent: 'center' }}>
      {(items || []).map((item, i) => (
        <div key={i} style={{ background: '#fff', borderRadius: 12, padding: 24, maxWidth: 320, flex: 1, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
          <p style={{ fontStyle: 'italic', margin: '0 0 16px', lineHeight: 1.6 }}>"{item.text}"</p>
          <div><strong>{item.name}</strong><span style={{ opacity: 0.6, marginLeft: 8 }}>{item.role}</span></div>
        </div>
      ))}
    </div>
  )
}`,
  Pricing: `export default function Pricing({ items }) {
  return (
    <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', justifyContent: 'center', padding: '48px 24px' }}>
      {(items || []).map((item, i) => (
        <div key={i} style={{ background: item.popular ? '#2563eb' : '#fff', color: item.popular ? '#fff' : '#1f2937', borderRadius: 16, padding: 32, maxWidth: 300, flex: 1, boxShadow: item.popular ? '0 4px 20px rgba(37,99,235,0.3)' : '0 1px 3px rgba(0,0,0,0.1)', transform: item.popular ? 'scale(1.05)' : 'none', position: 'relative' }}>
          {item.popular && <span style={{ position: 'absolute', top: -12, right: 24, background: '#f97316', color: '#fff', padding: '4px 12px', borderRadius: 20, fontSize: '0.75rem', fontWeight: 600 }}>Popular</span>}
          <h3 style={{ margin: '0 0 8px', fontSize: '1.25rem' }}>{item.name}</h3>
          <div style={{ fontSize: '2.5rem', fontWeight: 800, margin: '0 0 16px' }}>{item.price}<span style={{ fontSize: '1rem', fontWeight: 400, opacity: 0.7 }}>/mo</span></div>
          <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px' }}>{(item.features || []).map((f, j) => <li key={j} style={{ padding: '6px 0', borderBottom: '1px solid rgba(0,0,0,0.1)' }}>✓ {f}</li>)}</ul>
          <button style={{ background: item.popular ? '#fff' : '#2563eb', color: item.popular ? '#2563eb' : '#fff', border: 'none', padding: '12px 24px', borderRadius: 8, fontWeight: 600, cursor: 'pointer', width: '100%', fontSize: '1rem' }}>{item.cta || 'Get Started'}</button>
        </div>
      ))}
    </div>
  )
}`,
  Features: `export default function Features({ items, columns }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: \`repeat(\${columns || 3}, 1fr)\`, gap: 24, padding: '48px 24px' }}>
      {(items || []).map((item, i) => (
        <div key={i} style={{ textAlign: 'center', padding: 24 }}>
          <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>{item.icon}</div>
          <h3 style={{ margin: '0 0 8px', fontSize: '1.125rem' }}>{item.title}</h3>
          <p style={{ margin: 0, opacity: 0.7, lineHeight: 1.5 }}>{item.description}</p>
        </div>
      ))}
    </div>
  )
}`,
  ContactForm: `export default function ContactForm({ bgColor, fields, submitText }) {
  const fieldLabels = { name: 'Name', email: 'Email', message: 'Message' }
  return (
    <div style={{ background: bgColor || '#ffffff', padding: '48px 24px', maxWidth: 480, margin: '0 auto', borderRadius: 12 }}>
      <h3 style={{ margin: '0 0 24px', fontSize: '1.5rem' }}>Contact Us</h3>
      {(fields || ['name', 'email', 'message']).map((field) => (
        <div key={field} style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', marginBottom: 4, fontWeight: 500 }}>{fieldLabels[field] || field}</label>
          {field === 'message' ? (
            <textarea rows={4} style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #e5e7eb', fontFamily: 'inherit', resize: 'vertical' }} />
          ) : (
            <input type={field === 'email' ? 'email' : 'text'} style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #e5e7eb', fontFamily: 'inherit' }} />
          )}
        </div>
      ))}
      <button style={{ background: '#2563eb', color: '#fff', border: 'none', padding: '12px 24px', borderRadius: 8, fontWeight: 600, cursor: 'pointer', width: '100%', fontSize: '1rem' }}>{submitText || 'Send Message'}</button>
    </div>
  )
}`,
  Faq: `import { useState } from 'react'

export default function Faq({ items }) {
  const [open, setOpen] = useState(null)
  return (
    <div style={{ padding: '48px 24px', maxWidth: 720, margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center', margin: '0 0 32px' }}>FAQ</h2>
      {(items || []).map((item, i) => (
        <div key={i} style={{ borderBottom: '1px solid #e5e7eb', padding: '16px 0', cursor: 'pointer' }} onClick={() => setOpen(open === i ? null : i)}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 600 }}>
            {item.question}
            <span style={{ transform: open === i ? 'rotate(180deg)' : 'none', transition: '0.2s' }}>▼</span>
          </div>
          {open === i && <p style={{ margin: '12px 0 0', opacity: 0.7, lineHeight: 1.6 }}>{item.answer}</p>}
        </div>
      ))}
    </div>
  )
}`,
  LogoCloud: `export default function LogoCloud({ logos }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 32, justifyContent: 'center', alignItems: 'center', padding: '48px 24px', opacity: 0.6 }}>
      {(logos || []).map((src, i) => <img key={i} src={src} alt={\`Logo \${i + 1}\`} style={{ height: 40 }} />)}
    </div>
  )
}`,
  Video: `export default function Video({ src, width, height }) {
  return (
    <div style={{ width: width || '100%', maxWidth: '100%' }}>
      <iframe src={src} style={{ width: '100%', height: height || 400, border: 'none', borderRadius: 12 }} allowFullScreen title="Video" />
    </div>
  )
}`,
  IconList: `export default function IconList({ items, color }) {
  return (
    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
      {(items || []).map((item, i) => (
        <li key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0', fontSize: '1rem' }}>
          <span style={{ color: color || '#2563eb', fontWeight: 700, fontSize: '1.25rem' }}>{item.icon}</span>
          {item.text}
        </li>
      ))}
    </ul>
  )
}`,
  Flex: `export default function Flex({ children, direction, wrap, justify, align, gap, padding, bgColor }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: direction || 'row',
      flexWrap: wrap || 'wrap',
      justifyContent: justify || 'flex-start',
      alignItems: align || 'stretch',
      gap: gap || 16,
      padding: padding || 16,
      background: bgColor || 'transparent',
      borderRadius: 8,
      minHeight: 60,
    }}>
      {children}
    </div>
  )
}`,
}

function generateAppJsx(config) {
  const { pages } = config
  const widgetImportMap = {
    navbar: 'Navbar', hero: 'Hero', button: 'Button', card: 'Card', image: 'Image',
    text: 'Text', heading: 'Heading', footer: 'Footer', columns: 'Columns',
    flex: 'Flex',
    spacer: 'Spacer', divider: 'Divider', gallery: 'Gallery', testimonials: 'Testimonials',
    pricing: 'Pricing', features: 'Features', contactForm: 'ContactForm', faq: 'Faq',
    logoCloud: 'LogoCloud', video: 'Video', iconList: 'IconList',
  }

  const usedWidgets = new Set()
  pages.forEach((p) => p.widgets.forEach((w) => usedWidgets.add(w.type)))

  const imports = []
  usedWidgets.forEach((type) => {
    const name = widgetImportMap[type]
    if (name) imports.push(`import ${name} from './widgets/${name}'`)
  })

  const renderWidget = (w) => {
    const name = widgetImportMap[w.type]
    const props = Object.entries(w.props || {})
      .map(([k, v]) => {
        if (Array.isArray(v)) return `${k}={${JSON.stringify(v)}}`
        if (typeof v === 'object' && v !== null) return `${k}={${JSON.stringify(v)}}`
        if (typeof v === 'string') return `${k}="${v}"`
        return `${k}={${v}}`
      })
      .join(' ')
    return `      <${name} ${props} />`
  }

  return `import React from 'react'
${imports.join('\n')}

export default function App() {
  return (
    <div>
${pages.map((p) => p.widgets.map(renderWidget).join('\n')).join('\n')}
    </div>
  )
}`
}

export async function exportZip(config) {
  const zip = new JSZip()

  const { pages } = config

  zip.file('package.json', createPackageJson(config))
  zip.file('vite.config.js', createViteConfig())
  zip.file('index.html', createIndexHtml(pages[0]?.name || 'My Page'))
  zip.file('src/main.jsx', createMainJsx())
  zip.file('src/App.jsx', generateAppJsx(config))
  zip.file('src/index.css', generateCSS(config))

  const widgetFolder = zip.folder('src/widgets')
  const widgetImportMap = {
    navbar: 'Navbar', hero: 'Hero', button: 'Button', card: 'Card', image: 'Image',
    text: 'Text', heading: 'Heading', footer: 'Footer', columns: 'Columns',
    flex: 'Flex',
    spacer: 'Spacer', divider: 'Divider', gallery: 'Gallery', testimonials: 'Testimonials',
    pricing: 'Pricing', features: 'Features', contactForm: 'ContactForm', faq: 'Faq',
    logoCloud: 'LogoCloud', video: 'Video', iconList: 'IconList',
  }

  const usedWidgets = new Set()
  pages.forEach((p) => p.widgets.forEach((w) => usedWidgets.add(w.type)))

  usedWidgets.forEach((type) => {
    const name = widgetImportMap[type]
    if (name && widgetTemplates[name]) {
      widgetFolder.file(`${name}.jsx`, widgetTemplates[name])
    }
  })

  const blob = await zip.generateAsync({ type: 'blob' })
  saveAs(blob, 'react-page.zip')
}
