export default function Hero({ title, subtitle, bgColor, textColor, align, padding, actions }) {
  return (
    <section
      className="flex flex-col justify-center min-h-[300px]"
      style={{
        background: bgColor,
        color: textColor,
        textAlign: align,
        padding: `${padding}px 24px`,
        alignItems: align === 'center' ? 'center' : align === 'right' ? 'flex-end' : 'flex-start',
      }}
    >
      <h1
        className="font-extrabold m-0 mb-4 max-w-[720px] leading-tight"
        style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
      >
        {title}
      </h1>
      <p className="text-lg opacity-85 max-w-[560px] m-0 mb-6 leading-relaxed">
        {subtitle}
      </p>
      {(actions || []).length > 0 && (
        <div className="flex gap-3 flex-wrap" style={{ justifyContent: align === 'center' ? 'center' : align === 'right' ? 'flex-end' : 'flex-start' }}>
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
