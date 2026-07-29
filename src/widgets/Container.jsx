export default function Container({ children, bgColor, padding, maxWidth }) {
  return (
    <div
      style={{
        background: bgColor,
        padding,
        maxWidth,
        margin: '0 auto',
        width: '100%',
      }}
    >
      {children}
    </div>
  )
}
