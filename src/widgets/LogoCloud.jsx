export default function LogoCloud({ logos }) {
  return (
    <div className="flex flex-wrap gap-8 justify-center items-center py-12 px-6 opacity-60">
      {(logos || []).map((src, i) => (
        <img key={i} src={src} alt={`Logo ${i + 1}`} className="h-10" />
      ))}
    </div>
  )
}
