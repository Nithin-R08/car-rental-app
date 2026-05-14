import { Shield, Clock, Star, Award, Users, Car } from 'lucide-react';

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-6 pt-28 pb-20">
      {/* Header */}
      <div className="text-center mb-16 max-w-2xl mx-auto">
        <p className="text-primary text-xs font-semibold uppercase tracking-widest mb-3">About Us</p>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-5">Redefining Premium<br />Car Rental</h1>
        <p className="text-gray-400 leading-relaxed">
          Founded in 2015, CarRental has grown to become India's most trusted luxury car rental platform.
          We believe every journey should be extraordinary.
        </p>
      </div>

      {/* Image */}
      <div className="relative rounded-3xl overflow-hidden h-72 mb-20">
        <img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1400&q=80" alt="fleet" className="w-full h-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-900/80 to-transparent flex items-center px-12">
          <div>
            <h2 className="text-white text-3xl font-bold mb-2">500+ Premium Vehicles</h2>
            <p className="text-gray-300 text-sm">Across 20+ cities in India</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-20">
        {[
          { icon: Car, val: '500+', label: 'Vehicles' },
          { icon: Users, val: '50K+', label: 'Customers' },
          { icon: Star, val: '4.9', label: 'Avg Rating' },
          { icon: Award, val: '10+', label: 'Awards Won' },
        ].map(({ icon: Icon, val, label }) => (
          <div key={label} className="bg-dark-700 border border-white/5 rounded-2xl p-6 text-center">
            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-3">
              <Icon size={18} className="text-primary" />
            </div>
            <p className="text-3xl font-bold text-white">{val}</p>
            <p className="text-gray-500 text-sm mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Values */}
      <div className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Our Core Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Shield, title: 'Safety First', desc: 'Every car is thoroughly inspected, insured, and sanitized before every rental. Your safety is our top priority.' },
            { icon: Star, title: 'Excellence', desc: 'We curate only the finest vehicles and partner with the best service providers to deliver a truly premium experience.' },
            { icon: Clock, title: 'Reliability', desc: 'On-time pickup, transparent pricing, and 24/7 support. When we make a promise, we keep it.' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-dark-700 border border-white/5 rounded-2xl p-7">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-5">
                <Icon size={22} className="text-primary" />
              </div>
              <h3 className="text-white font-semibold text-lg mb-2">{title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Team */}
      <div>
        <h2 className="text-2xl font-bold text-white text-center mb-10">Meet the Team</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {[
            { name: 'Aryan Kapoor', role: 'CEO & Founder', initials: 'AK' },
            { name: 'Sneha Reddy', role: 'Head of Operations', initials: 'SR' },
            { name: 'Vikram Nair', role: 'Fleet Manager', initials: 'VN' },
            { name: 'Priya Joshi', role: 'Customer Experience', initials: 'PJ' },
          ].map(p => (
            <div key={p.name} className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-primary/30 to-primary/5 border border-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-3 text-primary font-bold text-xl">
                {p.initials}
              </div>
              <p className="text-white font-medium text-sm">{p.name}</p>
              <p className="text-gray-500 text-xs mt-0.5">{p.role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
