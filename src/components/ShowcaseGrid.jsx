export default function ShowcaseGrid() {
    const items = [
      { title: 'Sedan Car', tag: 'Vehicle', img: '/src/assets/vehicle-car.svg' },
      { title: 'Tempo Traveller', tag: 'Vehicle', img: '/src/assets/vehicle-van.svg' },
      { title: 'Mini Bus', tag: 'Vehicle', img: '/src/assets/vehicle-bus.svg' },
      { title: 'Beach Escape', tag: 'Tour', img: '/src/assets/tour-beach.svg' },
      { title: 'Mountain Trek', tag: 'Tour', img: '/src/assets/tour-mountain.svg' },
      { title: 'City Heritage', tag: 'Tour', img: '/src/assets/tour-city.svg' },
    ]
  
    return (
      <div className="grid md:grid-cols-3 gap-6">
        {items.map((it, i) => (
          <div key={i} className="card hover:shadow-lift transition-shadow">
            <div className="aspect-[4/3] overflow-hidden rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-center">
              <img src={it.img} alt={it.title} className="w-full h-full object-contain p-6" />
            </div>
            <div className="mt-3 flex items-center justify-between">
              <div>
                <div className="font-semibold">{it.title}</div>
                <div className="text-xs text-slate-500">{it.tag}</div>
              </div>
              <a href={`https://wa.me/919999999999?text=Hi%2C%20I%27m%20interested%20in%20${encodeURIComponent(it.title)}`} target="_blank" rel="noreferrer" className="text-brand-700 hover:underline">
                Enquire →
              </a>
            </div>
          </div>
        ))}
      </div>
    )
  }
  