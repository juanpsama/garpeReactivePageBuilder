export default function Footer({ text, bgColor, textColor, links }) {
  return (
    <footer
      style={{
        background: bgColor,
        color: textColor,
        padding: '32px 24px',
        textAlign: 'center',
      }}
    >
      <p style={{ margin: '0 0 12px', opacity: 0.85 }}>{text}</p>
      {links && links.length > 0 && (
        <div style={{ display: 'flex', justifyContent: 'center', gap: 16, fontSize: '0.875rem' }}>
          {links.map((link, i) => (
            <span key={i} style={{ cursor: 'pointer', opacity: 0.7 }}>
              {link}
            </span>
          ))}
        </div>
      )}
    </footer>
  )
}
