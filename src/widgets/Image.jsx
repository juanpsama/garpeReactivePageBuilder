export default function ImageWidget({ src, alt, width, height, radius }) {
  return (
    <img
      src={src}
      alt={alt}
      className="object-cover block"
      style={{ width, height, borderRadius: radius }}
    />
  )
}
