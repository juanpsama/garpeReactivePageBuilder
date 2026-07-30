export default function ContactForm({ email, bgColor, fields, submitText }) {
  const fieldLabels = { name: 'Name', email: 'Email', message: 'Message' }
  return (
    <div
      className="py-12 px-6 max-w-md mx-auto rounded-xl"
      style={{ background: bgColor }}
    >
      <h3 className="m-0 mb-6 text-2xl">Contact Us</h3>
      {(fields || ['name', 'email', 'message']).map((field) => (
        <div key={field} className="mb-4">
          <label className="block mb-1 font-medium">
            {fieldLabels[field] || field}
          </label>
          {field === 'message' ? (
            <textarea
              rows={4}
              className="w-full p-2.5 rounded-lg border border-gray-200 resize-y"
              style={{ fontFamily: 'inherit' }}
            />
          ) : (
            <input
              type={field === 'email' ? 'email' : 'text'}
              className="w-full p-2.5 rounded-lg border border-gray-200"
              style={{ fontFamily: 'inherit' }}
            />
          )}
        </div>
      ))}
      <button className="bg-blue-600 text-white border-none px-6 py-3 rounded-lg font-semibold cursor-pointer w-full text-base">
        {submitText || 'Send Message'}
      </button>
    </div>
  )
}
