export default function Testimonials({ items, bgColor }) {
  return (
    <div
      style={{
        background: bgColor,
        padding: '48px 24px',
        display: 'flex',
        gap: 24,
        flexWrap: 'wrap',
        justifyContent: 'center',
      }}
    >
      {(items || []).map((item, i) => (
        <div
          key={i}
          style={{
            background: '#fff',
            borderRadius: 12,
            padding: 24,
            maxWidth: 320,
            flex: 1,
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          }}
        >
          <p style={{ fontStyle: 'italic', margin: '0 0 16px', lineHeight: 1.6 }}>
            "{item.text}"
          </p>
          <div>
            <strong>{item.name}</strong>
            <span style={{ opacity: 0.6, marginLeft: 8 }}>{item.role}</span>
          </div>
        </div>
      ))}
    </div>
  )
}
