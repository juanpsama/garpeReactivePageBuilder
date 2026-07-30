export default function Features({ items, columns }) {
  return (
    <div
      className="px-6 py-12"
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${columns || 3}, 1fr)`,
        gap: 24,
      }}
    >
      {(items || []).map((item, i) => (
        <div key={i} className="text-center p-6">
          <div className="text-4xl mb-3">{item.icon}</div>
          <h3 className="m-0 mb-2 text-lg">{item.title}</h3>
          <p className="m-0 opacity-70 leading-relaxed">{item.description}</p>
        </div>
      ))}
    </div>
  )
}
