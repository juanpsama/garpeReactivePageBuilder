import { useState } from 'react'

export default function Faq({ items }) {
  const [open, setOpen] = useState(null)
  return (
    <div style={{ padding: '48px 24px', maxWidth: 720, margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center', margin: '0 0 32px' }}>FAQ</h2>
      {(items || []).map((item, i) => (
        <div
          key={i}
          style={{
            borderBottom: '1px solid #e5e7eb',
            padding: '16px 0',
            cursor: 'pointer',
          }}
          onClick={() => setOpen(open === i ? null : i)}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontWeight: 600,
            }}
          >
            {item.question}
            <span style={{ transform: open === i ? 'rotate(180deg)' : 'none', transition: '0.2s' }}>
              ▼
            </span>
          </div>
          {open === i && (
            <p style={{ margin: '12px 0 0', opacity: 0.7, lineHeight: 1.6 }}>{item.answer}</p>
          )}
        </div>
      ))}
    </div>
  )
}
