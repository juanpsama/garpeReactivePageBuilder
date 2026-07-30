import { useState } from 'react'

export default function Faq({ items }) {
  const [open, setOpen] = useState(null)
  return (
    <div className="py-12 px-6 max-w-[720px] mx-auto">
      <h2 className="text-center m-0 mb-8">FAQ</h2>
      {(items || []).map((item, i) => (
        <div
          key={i}
          className="border-b border-gray-200 py-4 cursor-pointer"
          onClick={() => setOpen(open === i ? null : i)}
        >
          <div className="flex justify-between items-center font-semibold">
            {item.question}
            <span style={{ transform: open === i ? 'rotate(180deg)' : 'none', transition: '0.2s' }}>
              ▼
            </span>
          </div>
          {open === i && (
            <p className="mt-3 opacity-70 leading-relaxed">{item.answer}</p>
          )}
        </div>
      ))}
    </div>
  )
}
