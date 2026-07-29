export default function LogoCloud({ logos }) {
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 32,
        justifyContent: 'center',
        alignItems: 'center',
        padding: '48px 24px',
        opacity: 0.6,
      }}
    >
      {(logos || []).map((src, i) => (
        <img key={i} src={src} alt={`Logo ${i + 1}`} style={{ height: 40 }} />
      ))}
    </div>
  )
}
