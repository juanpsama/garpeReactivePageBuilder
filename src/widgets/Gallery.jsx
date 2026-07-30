export default function Gallery({ images, columns, gap, radius }) {
  return (
    <div
      className="grid w-full"
      style={{
        gridTemplateColumns: `repeat(${columns || 3}, 1fr)`,
        gap,
      }}
    >
      {(images || []).map((src, i) => (
        <img
          key={i}
          src={src}
          alt={`Gallery ${i + 1}`}
          className="w-full h-48 object-cover"
          style={{ borderRadius: radius }}
        />
      ))}
    </div>
  )
}
