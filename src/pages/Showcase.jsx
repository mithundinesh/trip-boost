import ShowcaseGrid from '../components/ShowcaseGrid'

export default function Showcase() {
  return (
    <div className="container mx-auto px-6 py-16">
      <h1 className="text-3xl md:text-4xl font-extrabold mb-4">Vehicles & Tours Showcase</h1>
      <p className="text-slate-600 max-w-2xl mb-8">A glimpse of what your customers will see — clean, visual cards that convert.</p>
      <ShowcaseGrid />
    </div>
  )
}
