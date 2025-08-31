import FeatureCard from '../components/FeatureCard'

export default function Features() {
  const features = [
    { title: 'CMS for Tours', desc: 'Create SEO-friendly tour pages with itinerary, price & gallery.', icon: '📝' },
    { title: 'Vehicles Manager', desc: 'Add cars, buses, drivers, availability & pricing rules.', icon: '🚐' },
    { title: 'Orders & Invoices', desc: 'Track bookings, invoices, GST invoices and receipts.', icon: '💳' },
    { title: 'Manager App', desc: 'Android app for viewing bookings & support.', icon: '📲' },
    { title: 'Agent Panel', desc: 'Reseller/agent logins with commission setup.', icon: '🧑‍💼' },
    { title: 'Integrations', desc: 'Razorpay, Stripe, UPI, SMS gateways & WhatsApp.', icon: '🔌' }
  ]

  return (
    <div className="container mx-auto px-6 py-16">
      <h1 className="text-3xl md:text-4xl font-extrabold mb-4">Feature Highlights</h1>
      <p className="text-slate-600 max-w-2xl mb-8">Everything you need to run a modern travel business.</p>
      <div className="grid md:grid-cols-3 gap-6">
        {features.map((f, i) => <FeatureCard key={i} title={f.title} desc={f.desc} icon={f.icon} />)}
      </div>
    </div>
  )
}
