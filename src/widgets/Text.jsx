export default function TextWidget({ content, color, size, align, weight }) {
  return (
    <p
      className="m-0 leading-relaxed"
      style={{ color, fontSize: size, textAlign: align, fontWeight: weight }}
    >
      {content}
    </p>
  )
}
