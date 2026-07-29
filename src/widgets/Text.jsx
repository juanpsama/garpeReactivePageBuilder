export default function TextWidget({ content, color, size, align, weight }) {
  return (
    <p
      style={{
        color,
        fontSize: size,
        textAlign: align,
        fontWeight: weight,
        margin: 0,
        lineHeight: 1.6,
      }}
    >
      {content}
    </p>
  )
}
