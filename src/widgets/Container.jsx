export default function Container({ children, bgColor, padding, maxWidth }) {
  return (
    <div
      className="mx-auto w-full"
      style={{ background: bgColor, padding, maxWidth }}
    >
      {children}
    </div>
  )
}
