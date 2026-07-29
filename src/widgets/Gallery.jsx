export default function Gallery({ images, columns, gap, radius }) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${columns || 3}, 1fr)`,
        gap,
        width: '100%',
      }}
    >
      {(images || []).map((src, i) => (
        <img
          key={i}
          src={src}
          alt={`Gallery ${i + 1}`}
          style={{
            width: '100%',
            height: 200,
            objectFit: 'cover',
            borderRadius: radius,
          }}
        />
      ))}
    </div>
  )
}
