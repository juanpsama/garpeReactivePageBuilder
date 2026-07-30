export default function Pricing({ items }) {
  return (
    <div className="flex gap-6 flex-wrap justify-center py-12 px-6">
      {(items || []).map((item, i) => (
        <div
          key={i}
          className="rounded-2xl p-8 max-w-72 flex-1 relative"
          style={{
            background: item.popular ? '#2563eb' : '#fff',
            color: item.popular ? '#fff' : '#1f2937',
            boxShadow: item.popular
              ? '0 4px 20px rgba(37,99,235,0.3)'
              : '0 1px 3px rgba(0,0,0,0.1)',
            transform: item.popular ? 'scale(1.05)' : 'none',
          }}
        >
          {item.popular && (
            <span className="absolute -top-3 right-6 bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
              Popular
            </span>
          )}
          <h3 className="m-0 mb-2 text-xl">{item.name}</h3>
          <div className="text-4xl font-extrabold m-0 mb-4">
            {item.price}
            <span className="text-base font-normal opacity-70">/mo</span>
          </div>
          <ul className="list-none p-0 m-0 mb-6">
            {(item.features || []).map((f, j) => (
              <li key={j} className="py-1.5" style={{ borderBottom: '1px solid rgba(0,0,0,0.1)' }}>
                ✓ {f}
              </li>
            ))}
          </ul>
          <button
            className="border-none px-6 py-3 rounded-lg font-semibold cursor-pointer w-full text-base"
            style={{
              background: item.popular ? '#fff' : '#2563eb',
              color: item.popular ? '#2563eb' : '#fff',
            }}
          >
            {item.cta || 'Get Started'}
          </button>
        </div>
      ))}
    </div>
  )
}
