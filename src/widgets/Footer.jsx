export default function Footer({ text, bgColor, textColor, links }) {
  return (
    <footer
      className="px-6 py-8 text-center"
      style={{ background: bgColor, color: textColor }}
    >
      <p className="m-0 mb-3 opacity-85">{text}</p>
      {links && links.length > 0 && (
        <div className="flex justify-center gap-4 text-sm">
          {links.map((link, i) => (
            <span key={i} className="cursor-pointer opacity-70" style={{}}>
              {link}
            </span>
          ))}
        </div>
      )}
    </footer>
  )
}
