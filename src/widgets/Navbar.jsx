export default function Navbar({ logo, links, bgColor, textColor, sticky }) {
  return (
    <nav
      style={{
        background: bgColor,
        color: textColor,
        position: sticky ? 'sticky' : 'relative',
        top: 0,
        zIndex: 50,
        padding: '12px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        fontFamily: 'inherit',
      }}
    >
      <div style={{ fontWeight: 700, fontSize: '1.25rem' }}>{logo}</div>
      <div style={{ display: 'flex', gap: 16 }}>
        {links.map((link, i) => (
          <span key={i} style={{ cursor: 'pointer', opacity: 0.85 }}>
            {link}
          </span>
        ))}
      </div>
    </nav>
  )
}
