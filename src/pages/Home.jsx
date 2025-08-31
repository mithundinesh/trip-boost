import Hero from '../components/Hero'
import FeatureCard from '../components/FeatureCard'
import CtaBanner from '../components/CtaBanner'
import Timeline from '../components/Timeline'
import { Globe, Smartphone, NotebookPen } from 'lucide-react'
// import ShowcaseGrid from '../components/ShowcaseGrid'

export default function Home() {
  return (
    <div>
      <Hero />

      <main className="container mx-auto px-6 py-16 space-y-16">
        <section id="features" className="grid md:grid-cols-3 gap-6">
          <FeatureCard title="Travel Website" desc="SEO-ready Customized website with online booking." icon={<Globe/>} />
          <FeatureCard title="Mobile App" desc="Android app for Managers to view & manage bookings." icon={<Smartphone/>} />
          <FeatureCard title="Domain & Hosting" desc="Delivering your site with your own domain." icon={<NotebookPen/>} />
        </section>

        <section>
          {/* <div className="card"> */}
          <h3 className="text-xl font-bold mb-3">How It Works</h3>
          <Timeline />
          {/* </div> */}
        </section>
        {/* <section className="grid md:grid-cols-2 gap-8">
          <div className="card">
            <h3 className="text-xl font-bold mb-3">Why Choose Us</h3>
            <ul className="list-disc pl-5 text-slate-700 space-y-2">
              <li>Launch in days, not months</li>
              <li>Modern UI with high conversion</li>
              <li>Built for Indian payments & GST</li>
              <li>24x7 human support</li>
            </ul>
          </div>
        </section> */}

        <CtaBanner />

        <section>
          <h3 className="text-2xl font-bold mb-4">About Product</h3>
          <p>Our travel product makes planning and booking trips super simple and stress-free. With a beautiful website and a handy mobile app, your customers can easily explore travel options, book tickets, and keep track of their bookings anytime they want. Every booking made on the website is instantly shown in the app, so travelers always have their details right at their fingertips. It’s designed to make travel smooth, convenient, and enjoyable for everyone.</p>
        </section>

        {/* <section>
          <h3 className="text-2xl font-bold mb-4">Showcase</h3>
          <ShowcaseGrid />
        </section> */}

        <section id="book-demo" className="card">
          <h3 className="text-2xl font-bold mb-2">Book a Live Demo</h3>
          <p className="text-slate-600">Talk to our team on WhatsApp. We’ll walk you through the website & mobile app.</p>
          <div className="mt-4">
            <a href="https://wa.me/919544177497?text=Hi%2C%20I%20want%20to%20book%20a%20demo%20for%20your%20Travel%20Product" target="_blank" rel="noreferrer" className="bg-gradient-to-r from-purple-500 to-blue-500 inline-flex items-center justify-center px-6 py-3 rounded-2xl bg-accent-500 hover:bg-accent-600 text-white font-semibold shadow-soft">
              Open WhatsApp 
            </a>
            {/* <p className="text-sm text-slate-500 mt-2">Replace <code>919999999999</code> with your business WhatsApp number.</p> */}
          </div>
        </section>
      </main>
    </div>
  )
}
