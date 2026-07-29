export default function Hero({ title, subtitle, bgColor, textColor, align, padding, actions }) {
  return (
    <section
      style={{
        background: bgColor,
        color: textColor,
        textAlign: align,
        padding: `${padding}px 24px`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: align === 'center' ? 'center' : align === 'right' ? 'flex-end' : 'flex-start',
        justifyContent: 'center',
        minHeight: 300,
      }}
    >
      <h1
        style={{
          fontSize: 'clamp(2rem, 5vw, 3.5rem)',
          fontWeight: 800,
          margin: '0 0 16px',
          maxWidth: 720,
          lineHeight: 1.2,
        }}
      >
        {title}
      </h1>
      <p style={{ fontSize: '1.125rem', maxWidth: 560, opacity: 0.85, margin: '0 0 24px', lineHeight: 1.6 }}>
        {subtitle}
      </p>
      {(actions || []).length > 0 && (
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: align === 'center' ? 'center' : align === 'right' ? 'flex-end' : 'flex-start' }}>
          {(actions || []).map((action, i) => (
            <button
              key={i}
              style={{
                background: action.bgColor || '#2563eb',
                color: action.textColor || '#ffffff',
                padding: '12px 24px',
                borderRadius: action.radius ?? 8,
                border: action.bgColor === 'transparent' || !action.bgColor ? `1px solid ${textColor || '#1f2937'}` : 'none',
                cursor: 'pointer',
                fontWeight: 600,
                fontSize: '1rem',
              }}
            >
              {action.text || 'Button'}
            </button>
          ))}
        </div>
      )}
    </section>
  )
}
