export default function ImageWidget({ src, alt, width, height, radius }) {
  return (
    <img
      src={src}
      alt={alt}
      style={{
        width,
        height,
        borderRadius: radius,
        objectFit: 'cover',
        display: 'block',
      }}
    />
  )
}
