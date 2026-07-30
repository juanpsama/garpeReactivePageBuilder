export default function Video({ src, width, height }) {
  return (
    <div className="max-w-full" style={{ width }}>
      <iframe
        src={src}
        className="w-full border-none rounded-xl"
        style={{ height }}
        allowFullScreen
        title="Video"
      />
    </div>
  )
}
