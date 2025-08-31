import { Link, NavLink } from 'react-router-dom'
import TitleImage from "../assets/title.png"

export default function Navbar() {
  // const whatsappNumber = "919544177497" // <<-- replace this with your number
  // const message = "Hi, I want to book a demo for your Travel Product"

  return (
    // <nav className="sticky top-0 z-50 bg-gradient-to-r from-[#4e342e] via-[#6d4c41] to-[#4e342e] backdrop-blur border-b border-slate-100">
    <nav className="bg-gradient-to-r from-purple-900 to-blue-900 sticky top-0 z-50 backdrop-blur border-b border-slate-100 bg-transparent">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 font-extrabold text-xl">
<img src={TitleImage} alt="Logo" className="h-10 w-auto"/>
        </Link>

        <div className="hidden md:flex items-center gap-6 ">
          <NavLink to="/features" className={({isActive}) => isActive ? 'text-brand-700 font-semibold' : 'text-white hover:text-brand-700'}>Features</NavLink>
          {/* <NavLink to="/showcase" className={({isActive}) => isActive ? 'text-brand-700 font-semibold' : 'text-white hover:text-brand-700'}>Showcase</NavLink> */}
          <NavLink to="/contact" className={({isActive}) => isActive ? 'text-brand-700 font-semibold' : 'text-white hover:text-brand-700'}>Contact</NavLink>
        </div>

        {/* <a
          href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`}
          target="_blank"
          rel="noreferrer"
          className="bg-gradient-to-r from-purple-500 to-blue-500 inline-flex items-center justify-center px-4 py-2 rounded-xl bg-accent-500 hover:bg-accent-600 text-white font-semibold shadow-soft"
        >
          📲 Book Demo
        </a> */}
      </div>
    </nav>
  )
}
