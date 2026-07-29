export default function Card({ title, content, bgColor, textColor, image, padding }) {
  return (
    <div
      style={{
        background: bgColor,
        color: textColor,
        borderRadius: 12,
        padding,
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        overflow: 'hidden',
      }}
    >
      {image && (
        <img
          src={image}
          alt={title}
          style={{ width: '100%', height: 180, objectFit: 'cover', borderRadius: 8, marginBottom: 12 }}
        />
      )}
      <h3 style={{ margin: '0 0 8px', fontSize: '1.25rem' }}>{title}</h3>
      <p style={{ margin: 0, opacity: 0.8, lineHeight: 1.5 }}>{content}</p>
    </div>
  )
}
