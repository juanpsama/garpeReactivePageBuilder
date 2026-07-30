export default function Testimonials({ items, bgColor }) {
  return (
    <div
      className="py-12 px-6 flex gap-6 flex-wrap justify-center"
      style={{ background: bgColor }}
    >
      {(items || []).map((item, i) => (
        <div
          key={i}
          className="bg-white rounded-xl p-6 max-w-80 flex-1 shadow-sm"
        >
          <p className="italic m-0 mb-4 leading-relaxed">
            &ldquo;{item.text}&rdquo;
          </p>
          <div>
            <strong>{item.name}</strong>
            <span className="opacity-60 ml-2">{item.role}</span>
          </div>
        </div>
      ))}
    </div>
  )
}
