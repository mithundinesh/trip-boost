// import { motion } from 'framer-motion'
// import WebsiteMock from "../assets/website-mock.png"

// export default function Hero() {
//   const whatsappNumber = "919999999999" // <<-- replace
//   const message = "Hi, I want to book a demo for your Travel Product"

//   return (
//     <section className="relative overflow-hidden">
//       <div className="absolute inset-0 bg-hero-pattern"></div>
//       <div
//         className="absolute inset-0 opacity-90"
//         style={{
//           backgroundImage:
//             "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2000&auto=format&fit=crop')",
//           backgroundSize: 'cover',
//           backgroundPosition: 'center'
//         }}
//       />
//       <div className="container mx-auto px-6 py-28 relative">
//         <div className="grid md:grid-cols-2 gap-12 items-center">
//           <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}>
//             <img src={WebsiteMock} alt="dashboard" className="w-full h-64 rounded-xl" />
//           </motion.div>
//           <div>
//             <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
//               className="text-4xl md:text-5xl font-extrabold text-white drop-shadow">
//               Your Travel Business, <span className="text-accent-500">Simplified</span>
//             </motion.h1>

//             <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
//               className="mt-4 text-lg text-white/90 max-w-xl">
//               Website + Mobile App for bookings, vehicles & tours. Manage everything in one place — beautiful UI that converts.
//             </motion.p>

//             <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.25 }} className="mt-8 flex gap-4">
//               <a href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer"
//                 className="inline-flex items-center justify-center px-6 py-3 rounded-2xl bg-white text-slate-900 font-semibold shadow-lg">
//                 📲 Book Demo
//               </a>

//               <a href="/showcase" className="inline-flex items-center justify-center px-6 py-3 rounded-2xl border border-white/30 text-white font-semibold bg-white/5 hover:bg-white/10">
//                 View Showcase
//               </a>
//             </motion.div>
//           </div>


//         </div>
//       </div>
//     </section>
//   )
// }



export default function Hero() {
  const whatsappNumber = "919544177497"; // change this
  const message = "Hi, I’d like to book a demo of your Travel Product";

  return (
    <section className="relative bg-cover bg-center h-[90vh] flex items-center justify-center text-white"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2000&auto=format&fit=crop')" }}>
      <div className="text-center max-w-3xl px-6">
        <h1 className="text-5xl font-bold mb-4">Your Travel Business, Simplified.</h1>
        <p className="text-lg mb-6">
          Website & Mobile App for booking, vehicles & tours. Manage everything in one place – beautifully & intuitively.
        </p>
        <div className="flex gap-4 justify-center">
          <a href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`}
             target="_blank"
             className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold shadow-lg hover:opacity-90">
            Book Demo
          </a>
          {/* <a href="#showcase"
             className="px-6 py-3 rounded-xl bg-white/20 border border-white font-semibold shadow-lg hover:bg-white/30">
            View Showcase
          </a> */}
        </div>
      </div>
    </section>
  );
}

