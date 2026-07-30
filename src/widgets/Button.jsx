export default function Button({ text, variant, size, fullWidth, bgColor, textColor, radius }) {
  const sizes = { sm: '8px 16px', md: '12px 24px', lg: '16px 32px' }
  const fontSize = { sm: '0.875rem', md: '1rem', lg: '1.125rem' }
  return (
    <div className="flex justify-center">
      <button
        className="border-none cursor-pointer font-semibold"
        style={{
          background: bgColor,
          color: textColor,
          padding: sizes[size] || sizes.md,
          borderRadius: radius,
          fontSize: fontSize[size] || fontSize.md,
          width: fullWidth ? '100%' : 'auto',
          transition: 'opacity 0.2s',
        }}
        onMouseEnter={(e) => (e.target.style.opacity = '0.9')}
        onMouseLeave={(e) => (e.target.style.opacity = '1')}
      >
        {text}
      </button>
    </div>
  )
}
