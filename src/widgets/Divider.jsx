export default function Divider({ color, thickness }) {
  return (
    <hr
      className="border-none my-4 w-full"
      style={{
        borderTop: `${thickness}px solid ${color}`,
      }}
    />
  )
}
