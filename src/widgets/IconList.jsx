export default function IconList({ items, color }) {
  return (
    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
      {(items || []).map((item, i) => (
        <li
          key={i}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '8px 0',
            fontSize: '1rem',
          }}
        >
          <span style={{ color, fontWeight: 700, fontSize: '1.25rem' }}>{item.icon}</span>
          {item.text}
        </li>
      ))}
    </ul>
  )
}
