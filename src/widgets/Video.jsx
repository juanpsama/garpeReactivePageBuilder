export default function Video({ src, width, height }) {
  return (
    <div style={{ width, maxWidth: '100%' }}>
      <iframe
        src={src}
        style={{
          width: '100%',
          height,
          border: 'none',
          borderRadius: 12,
        }}
        allowFullScreen
        title="Video"
      />
    </div>
  )
}
