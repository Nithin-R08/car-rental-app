import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Calendar, ArrowRight, Shield, Clock, Star, ChevronRight, CheckCircle } from 'lucide-react';
import { cars, testimonials } from '../data/cars';
import CarCard from '../components/features/CarCard';

export default function Home() {
  const [pickup, setPickup] = useState('');
  const [pickupDate, setPickupDate] = useState('');
  const [returnDate, setReturnDate] = useState('');

  const featured = cars.filter(c => c.featured);

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1600&q=80"
            alt="hero"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-dark-900/50 via-dark-900/70 to-dark-900" />
        </div>

        {/* Glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-10 text-center">
          {/* Tag */}
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-6">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-primary text-xs font-medium tracking-wide">Premium Car Rental Service</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
            Luxury Cars on{' '}
            <span className="gold-gradient">Your Terms</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Discover our exclusive fleet of premium vehicles. From sleek sedans to powerful SUVs — drive what you deserve.
          </p>

          {/* Search Box */}
          <div className="bg-dark-700/80 backdrop-blur-xl border border-white/10 rounded-2xl p-4 md:p-5 max-w-4xl mx-auto shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="flex items-center gap-3 bg-dark-800 rounded-xl px-4 py-3 border border-white/5">
                <MapPin size={16} className="text-primary shrink-0" />
                <div className="flex-1 text-left">
                  <p className="text-gray-500 text-xs mb-0.5">Pickup Location</p>
                  <input
                    value={pickup}
                    onChange={e => setPickup(e.target.value)}
                    placeholder="City or Airport"
                    className="bg-transparent text-white text-sm w-full outline-none placeholder-gray-600"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 bg-dark-800 rounded-xl px-4 py-3 border border-white/5">
                <Calendar size={16} className="text-primary shrink-0" />
                <div className="flex-1 text-left">
                  <p className="text-gray-500 text-xs mb-0.5">Pickup Date</p>
                  <input
                    type="date"
                    value={pickupDate}
                    onChange={e => setPickupDate(e.target.value)}
                    className="bg-transparent text-white text-sm w-full outline-none [color-scheme:dark]"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 bg-dark-800 rounded-xl px-4 py-3 border border-white/5">
                <Calendar size={16} className="text-primary shrink-0" />
                <div className="flex-1 text-left">
                  <p className="text-gray-500 text-xs mb-0.5">Return Date</p>
                  <input
                    type="date"
                    value={returnDate}
                    onChange={e => setReturnDate(e.target.value)}
                    className="bg-transparent text-white text-sm w-full outline-none [color-scheme:dark]"
                  />
                </div>
              </div>
            </div>
            <div className="mt-3">
              <Link to="/cars" className="btn-gold w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-semibold">
                Search Available Cars
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 mt-12">
            {[
              { value: '500+', label: 'Premium Vehicles' },
              { value: '50K+', label: 'Happy Customers' },
              { value: '4.9★', label: 'Average Rating' },
              { value: '20+', label: 'Cities Covered' },
            ].map(s => (
              <div key={s.label} className="text-center">
                <p className="text-2xl font-bold text-white">{s.value}</p>
                <p className="text-gray-500 text-xs mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <p className="text-primary text-xs font-semibold uppercase tracking-widest mb-3">Why CarRental</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">The Premium Difference</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Shield,
              title: 'Fully Insured',
              desc: 'Every vehicle comes with comprehensive insurance coverage so you drive with complete peace of mind.',
            },
            {
              icon: Clock,
              title: '24/7 Support',
              desc: 'Our dedicated team is available around the clock to assist you anywhere, anytime.',
            },
            {
              icon: Star,
              title: 'Top-Rated Fleet',
              desc: 'Only vehicles with a 4.5+ rating make our fleet. Every car is inspected before your trip.',
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-dark-700 border border-white/5 rounded-2xl p-7 hover:border-primary/20 transition-all group">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <Icon size={22} className="text-primary" />
              </div>
              <h3 className="font-semibold text-white text-lg mb-2">{title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Cars */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex items-center justify-between mb-10">
          <div>
            <p className="text-primary text-xs font-semibold uppercase tracking-widest mb-2">Our Fleet</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white">Featured Vehicles</h2>
          </div>
          <Link to="/cars" className="hidden md:flex items-center gap-2 text-primary text-sm font-medium hover:gap-3 transition-all">
            View All Cars <ChevronRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map(car => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Link to="/cars" className="btn-gold inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm">
            View All Cars <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <p className="text-primary text-xs font-semibold uppercase tracking-widest mb-3">Simple Process</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">Book in 3 Easy Steps</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          <div className="hidden md:block absolute top-8 left-1/3 right-1/3 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
          {[
            { step: '01', title: 'Choose Your Car', desc: 'Browse our premium fleet and pick the perfect vehicle for your needs.' },
            { step: '02', title: 'Book & Confirm', desc: 'Select dates, fill in details, and get instant booking confirmation.' },
            { step: '03', title: 'Drive Away', desc: 'Pick up your car or get it delivered. Enjoy the open road.' },
          ].map(({ step, title, desc }) => (
            <div key={step} className="text-center">
              <div className="w-16 h-16 bg-primary/10 border border-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-5">
                <span className="text-primary font-bold text-xl">{step}</span>
              </div>
              <h3 className="font-semibold text-white text-lg mb-2">{title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-6 py-10 pb-20">
        <div className="text-center mb-12">
          <p className="text-primary text-xs font-semibold uppercase tracking-widest mb-3">Testimonials</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">What Our Clients Say</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map(t => (
            <div key={t.id} className="bg-dark-700 border border-white/5 rounded-2xl p-6 hover:border-primary/20 transition-all">
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={13} className="text-primary fill-primary" />
                ))}
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-5">"{t.comment}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center text-primary text-xs font-bold">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-white text-sm font-medium">{t.name}</p>
                  <p className="text-gray-500 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="bg-gradient-to-r from-dark-600 to-dark-700 border border-primary/20 rounded-3xl p-10 md:p-14 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent pointer-events-none" />
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 relative z-10">
            Ready to Drive in Style?
          </h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto relative z-10">
            Join 50,000+ satisfied customers. Book your luxury vehicle today and experience the difference.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center relative z-10">
            <Link to="/cars" className="btn-gold px-8 py-3.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 justify-center">
              Browse Fleet <ArrowRight size={16} />
            </Link>
            <Link to="/contact" className="bg-white/5 border border-white/10 text-white px-8 py-3.5 rounded-xl text-sm font-medium hover:bg-white/10 transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
