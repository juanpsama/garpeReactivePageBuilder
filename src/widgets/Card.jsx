export default function Card({ title, content, bgColor, textColor, image, padding }) {
  return (
    <div
      className="rounded-xl overflow-hidden shadow-sm"
      style={{ background: bgColor, color: textColor, padding }}
    >
      {image && (
        <img
          src={image}
          alt={title}
          className="w-full h-40 object-cover rounded-lg mb-3"
        />
      )}
      <h3 className="m-0 mb-2 text-xl">{title}</h3>
      <p className="m-0 opacity-80 leading-relaxed">{content}</p>
    </div>
  )
}
