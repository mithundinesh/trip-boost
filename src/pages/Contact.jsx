export default function Contact() {
  const whatsappNumber = "919544177497" // <<-- replace
  const message = "Hi, I want to book a demo for your Travel Product"

  return (
    <div className="container mx-auto px-6 py-16 text-center">
      <h1 className="text-3xl md:text-4xl font-extrabold mb-4">Contact Us</h1>
      <p className="text-slate-600 mb-6">We'd love to help you go live.</p>
      {/* <p className="text-slate-700 mb-2">📧 hello@example.com</p> */}
      <p className="text-slate-700 mb-4">📞 +91 9544177497</p>

      <a href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer" className="bg-gradient-to-r from-purple-500 to-blue-500 inline-flex items-center justify-center px-6 py-3 rounded-2xl bg-accent-500 hover:bg-accent-600 text-white font-semibold shadow-soft">
        📲 Chat on WhatsApp
      </a>
    </div>
  )
}
