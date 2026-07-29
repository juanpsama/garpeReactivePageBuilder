const tags = { h1: 'h1', h2: 'h2', h3: 'h3', h4: 'h4' }

export default function Heading({ content, level, color, align }) {
  const Tag = tags[level] || 'h2'
  const sizes = { h1: '2.5rem', h2: '2rem', h3: '1.5rem', h4: '1.25rem' }
  return (
    <Tag
      style={{
        color,
        textAlign: align,
        fontSize: sizes[level] || sizes.h2,
        fontWeight: 700,
        margin: 0,
        lineHeight: 1.3,
      }}
    >
      {content}
    </Tag>
  )
}
