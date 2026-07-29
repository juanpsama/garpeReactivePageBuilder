export default function Features({ items, columns }) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${columns || 3}, 1fr)`,
        gap: 24,
        padding: '48px 24px',
      }}
    >
      {(items || []).map((item, i) => (
        <div
          key={i}
          style={{
            textAlign: 'center',
            padding: 24,
          }}
        >
          <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>{item.icon}</div>
          <h3 style={{ margin: '0 0 8px', fontSize: '1.125rem' }}>{item.title}</h3>
          <p style={{ margin: 0, opacity: 0.7, lineHeight: 1.5 }}>{item.description}</p>
        </div>
      ))}
    </div>
  )
}
