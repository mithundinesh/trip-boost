export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-100">
      <div className="container mx-auto px-6 py-10 grid md:grid-cols-3 gap-8">
        <div>
          <div className="font-bold text-lg">TravelSuite</div>
          <p className="text-slate-600 mt-2">Website + Mobile App for travel businesses.</p>
        </div>
        <div>
          <div className="font-semibold">Quick Links</div>
          <ul className="mt-2 space-y-2 text-slate-600">
            <li><a href="/features" className="hover:underline">Features</a></li>
            {/* <li><a href="/showcase" className="hover:underline">Showcase</a></li> */}
            <li><a href="/contact" className="hover:underline">Contact</a></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold">Contact</div>
          <ul className="mt-2 space-y-2 text-slate-600">
            {/* <li>📧 hello@example.com</li> */}
            <li>📞 +91 9544177497</li>
            <li>🏢 Kannur, Kerala</li>
          </ul>
        </div>
      </div>
      <div className="text-center text-slate-500 text-sm py-6 border-t border-slate-100">
        © {new Date().getFullYear()} TravelSuite. All rights reserved.
      </div>
    </footer>
  )
}
