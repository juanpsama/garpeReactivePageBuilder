export default function IconList({ items, color }) {
  return (
    <ul className="list-none p-0 m-0">
      {(items || []).map((item, i) => (
        <li
          key={i}
          className="flex items-center gap-3 py-2 text-base"
        >
          <span className="font-bold text-xl" style={{ color }}>{item.icon}</span>
          {item.text}
        </li>
      ))}
    </ul>
  )
}
