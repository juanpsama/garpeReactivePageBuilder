export default function ContactForm({ email, bgColor, fields, submitText }) {
  const fieldLabels = { name: 'Name', email: 'Email', message: 'Message' }
  return (
    <div
      style={{
        background: bgColor,
        padding: '48px 24px',
        maxWidth: 480,
        margin: '0 auto',
        borderRadius: 12,
      }}
    >
      <h3 style={{ margin: '0 0 24px', fontSize: '1.5rem' }}>Contact Us</h3>
      {(fields || ['name', 'email', 'message']).map((field) => (
        <div key={field} style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', marginBottom: 4, fontWeight: 500 }}>
            {fieldLabels[field] || field}
          </label>
          {field === 'message' ? (
            <textarea
              rows={4}
              style={{
                width: '100%',
                padding: 10,
                borderRadius: 8,
                border: '1px solid #e5e7eb',
                fontFamily: 'inherit',
                resize: 'vertical',
              }}
            />
          ) : (
            <input
              type={field === 'email' ? 'email' : 'text'}
              style={{
                width: '100%',
                padding: 10,
                borderRadius: 8,
                border: '1px solid #e5e7eb',
                fontFamily: 'inherit',
              }}
            />
          )}
        </div>
      ))}
      <button
        style={{
          background: '#2563eb',
          color: '#fff',
          border: 'none',
          padding: '12px 24px',
          borderRadius: 8,
          fontWeight: 600,
          cursor: 'pointer',
          width: '100%',
          fontSize: '1rem',
        }}
      >
        {submitText || 'Send Message'}
      </button>
    </div>
  )
}
