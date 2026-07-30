export default function Navbar({ logo, links, bgColor, textColor, sticky }) {
  return (
    <nav
      className="top-0 z-50 px-6 py-3 flex items-center justify-between"
      style={{
        background: bgColor,
        color: textColor,
        position: sticky ? 'sticky' : 'relative',
      }}
    >
      <div className="font-bold text-xl">{logo}</div>
      <div className="flex gap-4">
        {links.map((link, i) => (
          <span key={i} className="cursor-pointer opacity-85">
            {link}
          </span>
        ))}
      </div>
    </nav>
  )
}
