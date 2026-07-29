export default function Divider({ color, thickness }) {
  return (
    <hr
      style={{
        border: 'none',
        borderTop: `${thickness}px solid ${color}`,
        margin: '16px 0',
        width: '100%',
      }}
    />
  )
}
