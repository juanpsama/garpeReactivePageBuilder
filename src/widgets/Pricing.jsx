export default function Pricing({ items }) {
  return (
    <div
      style={{
        display: 'flex',
        gap: 24,
        flexWrap: 'wrap',
        justifyContent: 'center',
        padding: '48px 24px',
      }}
    >
      {(items || []).map((item, i) => (
        <div
          key={i}
          style={{
            background: item.popular ? '#2563eb' : '#fff',
            color: item.popular ? '#fff' : '#1f2937',
            borderRadius: 16,
            padding: 32,
            maxWidth: 300,
            flex: 1,
            boxShadow: item.popular
              ? '0 4px 20px rgba(37,99,235,0.3)'
              : '0 1px 3px rgba(0,0,0,0.1)',
            transform: item.popular ? 'scale(1.05)' : 'none',
            position: 'relative',
          }}
        >
          {item.popular && (
            <span
              style={{
                position: 'absolute',
                top: -12,
                right: 24,
                background: '#f97316',
                color: '#fff',
                padding: '4px 12px',
                borderRadius: 20,
                fontSize: '0.75rem',
                fontWeight: 600,
              }}
            >
              Popular
            </span>
          )}
          <h3 style={{ margin: '0 0 8px', fontSize: '1.25rem' }}>{item.name}</h3>
          <div style={{ fontSize: '2.5rem', fontWeight: 800, margin: '0 0 16px' }}>
            {item.price}
            <span style={{ fontSize: '1rem', fontWeight: 400, opacity: 0.7 }}>/mo</span>
          </div>
          <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px' }}>
            {(item.features || []).map((f, j) => (
              <li key={j} style={{ padding: '6px 0', borderBottom: '1px solid rgba(0,0,0,0.1)' }}>
                ✓ {f}
              </li>
            ))}
          </ul>
          <button
            style={{
              background: item.popular ? '#fff' : '#2563eb',
              color: item.popular ? '#2563eb' : '#fff',
              border: 'none',
              padding: '12px 24px',
              borderRadius: 8,
              fontWeight: 600,
              cursor: 'pointer',
              width: '100%',
              fontSize: '1rem',
            }}
          >
            {item.cta || 'Get Started'}
          </button>
        </div>
      ))}
    </div>
  )
}
