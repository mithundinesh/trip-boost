export default function CtaBanner() {
    const whatsappNumber = "919544177497" // <<-- replace
    const message = "Hi, I want to book a demo for your Travel Product"
  
    return (
      <div className="card bg-gradient-to-r from-purple-500 to-blue-500 text-white">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-2xl font-bold">Ready to grow your travel business?</h3>
            <p className="opacity-90">Set up your website & mobile app in days, not months.</p>
          </div>
          <a href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer"
            className="inline-flex items-center justify-center px-6 py-3 rounded-2xl bg-white text-slate-900 font-semibold shadow-soft">
            📲 Book a Demo on WhatsApp
          </a>
        </div>
      </div>
    )
  }
  