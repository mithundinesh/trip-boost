import { motion } from 'framer-motion'

export default function FeatureCard({ title, desc, icon }) {
  return (
    <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45 }}
      className="card hover:shadow-lift transition-shadow">
      <div className="bg-gradient-to-r from-purple-500 to-blue-500 text-white w-fit rounded-[50%] p-[10px]">{icon}</div>
      <h3 className="text-lg font-bold mt-3">{title}</h3>
      <p className="text-slate-600 mt-2">{desc}</p>
    </motion.div>
  )
}
