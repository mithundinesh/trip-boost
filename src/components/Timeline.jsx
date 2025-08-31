import FeatureCard from "./FeatureCard"
import {Cloudy, Album, MonitorSmartphone, Bell} from 'lucide-react'

export default function Timeline() {
    const steps = [
      { title: 'Your Website', desc: 'Set up travel your  Customized website.', icon:<Cloudy/> },
      { title: 'Customer Booking', desc: 'Customers book tours & vehicles online through your website.', icon:<Album/>   },
      { title: 'Mobile App', desc: 'Manager view bookings and updates.', icon:<MonitorSmartphone/>  },
      { title: 'Manage & Grow', desc: 'Analytics, easy management and realtime notifications.', icon:<Bell/>  },
    ]
  
    return (
      <div className="grid md:grid-cols-4 gap-3">
        {steps.map((s, i) => (
          // <li key={i} className="mb-8 ms-6 relative pl-8">
          //   <span className="absolute -left-3 top-1 flex h-7 w-7 items-center justify-center rounded-full bg-brand-600 text-white text-sm">{i+1}</span>
          //   <h4 className="font-bold">{s.title}</h4>
          //   <p className="text-slate-600">{s.desc}</p>
          // </li>
          <FeatureCard key={i} title={s.title} desc={s.desc} icon={s.icon} />
        ))}
      </div>
    )
  }
  