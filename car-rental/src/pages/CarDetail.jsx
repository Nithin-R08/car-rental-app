import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, Users, Fuel, Zap, ArrowLeft, CheckCircle, Calendar, MapPin, Shield } from 'lucide-react';
import { cars } from '../data/cars';

export default function CarDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const car = cars.find(c => c.id === Number(id));

  const [form, setForm] = useState({ pickup: '', pickupDate: '', returnDate: '', name: '', phone: '', email: '' });
  const [booked, setBooked] = useState(false);

  if (!car) return (
    <div className="text-center pt-40">
      <p className="text-white text-xl mb-4">Car not found</p>
      <Link to="/cars" className="text-primary hover:underline">Back to fleet</Link>
    </div>
  );

  const days = form.pickupDate && form.returnDate
    ? Math.max(1, Math.ceil((new Date(form.returnDate) - new Date(form.pickupDate)) / (1000 * 60 * 60 * 24)))
    : 1;
  const total = car.price * days;

  const handleBook = () => {
    if (!form.name || !form.phone || !form.pickupDate || !form.returnDate || !form.pickup) {
      alert('Please fill all required fields');
      return;
    }
    setBooked(true);
  };

  if (booked) return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={40} className="text-green-400" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-3">Booking Confirmed!</h2>
        <p className="text-gray-400 mb-2">Your <span className="text-white">{car.name}</span> has been booked.</p>
        <p className="text-gray-500 text-sm mb-8">A confirmation will be sent to <span className="text-primary">{form.email}</span></p>
        <div className="bg-dark-700 border border-white/5 rounded-2xl p-5 mb-8 text-left space-y-3">
          <div className="flex justify-between text-sm"><span className="text-gray-500">Duration</span><span className="text-white">{days} day{days > 1 ? 's' : ''}</span></div>
          <div className="flex justify-between text-sm"><span className="text-gray-500">Pickup</span><span className="text-white">{form.pickup}</span></div>
          <div className="flex justify-between text-sm border-t border-white/5 pt-3"><span className="text-white font-semibold">Total Paid</span><span className="text-primary font-bold">₹{total.toLocaleString()}</span></div>
        </div>
        <Link to="/cars" className="btn-gold px-8 py-3 rounded-xl text-sm font-semibold inline-block">Browse More Cars</Link>
      </div>
    </div>
  );

  const related = cars.filter(c => c.id !== car.id && c.type === car.type).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-6 pt-28 pb-20">
      {/* Back */}
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-500 hover:text-white text-sm mb-8 transition-colors">
        <ArrowLeft size={15} /> Back to fleet
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left — Car Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Image */}
          <div className="relative rounded-2xl overflow-hidden h-72 md:h-96">
            <img src={car.image} alt={car.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-900/60 to-transparent" />
            <div className="absolute top-4 left-4 flex gap-2">
              <span className="bg-dark-900/80 backdrop-blur-sm text-xs text-gray-300 px-3 py-1.5 rounded-full border border-white/10">{car.type}</span>
              {car.featured && <span className="bg-primary/20 text-primary text-xs px-3 py-1.5 rounded-full border border-primary/30">Featured</span>}
            </div>
            <div className="absolute bottom-4 left-4">
              <p className="text-gray-400 text-xs">{car.brand} · {car.year}</p>
              <h1 className="text-white text-2xl font-bold">{car.name}</h1>
            </div>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={16} className={i < Math.floor(car.rating) ? 'text-primary fill-primary' : 'text-gray-700'} />
            ))}
            <span className="text-white font-medium">{car.rating}</span>
            <span className="text-gray-500 text-sm">({car.reviews} reviews)</span>
          </div>

          {/* Specs */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: Users, label: 'Seats', val: `${car.seats} People` },
              { icon: Fuel, label: 'Fuel', val: car.fuel },
              { icon: Zap, label: 'Transmission', val: car.transmission },
            ].map(({ icon: Icon, label, val }) => (
              <div key={label} className="bg-dark-700 border border-white/5 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-1">
                  <Icon size={14} className="text-primary" />
                  <span className="text-gray-500 text-xs">{label}</span>
                </div>
                <p className="text-white text-sm font-medium">{val}</p>
              </div>
            ))}
          </div>

          {/* Description */}
          <div className="bg-dark-700 border border-white/5 rounded-2xl p-6">
            <h3 className="text-white font-semibold mb-3">About this Car</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{car.description}</p>
          </div>

          {/* Features */}
          <div className="bg-dark-700 border border-white/5 rounded-2xl p-6">
            <h3 className="text-white font-semibold mb-4">Included Features</h3>
            <div className="grid grid-cols-2 gap-3">
              {car.features.map(f => (
                <div key={f} className="flex items-center gap-2.5 text-sm text-gray-400">
                  <CheckCircle size={14} className="text-primary shrink-0" />
                  {f}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right — Booking Form */}
        <div className="lg:col-span-1">
          <div className="bg-dark-700 border border-white/5 rounded-2xl p-6 sticky top-24">
            {/* Price */}
            <div className="mb-6">
              <p className="text-gray-500 text-xs mb-1">Daily Rate</p>
              <p className="text-3xl font-bold text-white">
                ₹{car.price.toLocaleString()}
                <span className="text-gray-500 text-base font-normal">/day</span>
              </p>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-gray-500 text-xs block mb-1.5">Full Name *</label>
                <input
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full bg-dark-800 border border-white/5 rounded-xl px-4 py-2.5 text-white text-sm outline-none focus:border-primary/40 transition-colors placeholder-gray-600"
                />
              </div>
              <div>
                <label className="text-gray-500 text-xs block mb-1.5">Phone Number *</label>
                <input
                  value={form.phone}
                  onChange={e => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="w-full bg-dark-800 border border-white/5 rounded-xl px-4 py-2.5 text-white text-sm outline-none focus:border-primary/40 transition-colors placeholder-gray-600"
                />
              </div>
              <div>
                <label className="text-gray-500 text-xs block mb-1.5">Email</label>
                <input
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  placeholder="you@email.com"
                  className="w-full bg-dark-800 border border-white/5 rounded-xl px-4 py-2.5 text-white text-sm outline-none focus:border-primary/40 transition-colors placeholder-gray-600"
                />
              </div>
              <div>
                <label className="text-gray-500 text-xs block mb-1.5">Pickup Location *</label>
                <div className="relative">
                  <MapPin size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600" />
                  <input
                    value={form.pickup}
                    onChange={e => setForm({ ...form, pickup: e.target.value })}
                    placeholder="City or Airport"
                    className="w-full bg-dark-800 border border-white/5 rounded-xl pl-9 pr-4 py-2.5 text-white text-sm outline-none focus:border-primary/40 transition-colors placeholder-gray-600"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-gray-500 text-xs block mb-1.5">Pickup Date *</label>
                  <input
                    type="date"
                    value={form.pickupDate}
                    onChange={e => setForm({ ...form, pickupDate: e.target.value })}
                    className="w-full bg-dark-800 border border-white/5 rounded-xl px-3 py-2.5 text-white text-sm outline-none [color-scheme:dark] focus:border-primary/40"
                  />
                </div>
                <div>
                  <label className="text-gray-500 text-xs block mb-1.5">Return Date *</label>
                  <input
                    type="date"
                    value={form.returnDate}
                    onChange={e => setForm({ ...form, returnDate: e.target.value })}
                    className="w-full bg-dark-800 border border-white/5 rounded-xl px-3 py-2.5 text-white text-sm outline-none [color-scheme:dark] focus:border-primary/40"
                  />
                </div>
              </div>
            </div>

            {/* Total */}
            {form.pickupDate && form.returnDate && (
              <div className="mt-4 p-3 bg-dark-800 rounded-xl border border-white/5 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">₹{car.price.toLocaleString()} × {days} day{days > 1 ? 's' : ''}</span>
                  <span className="text-white">₹{total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm border-t border-white/5 pt-2">
                  <span className="text-white font-semibold">Total</span>
                  <span className="text-primary font-bold">₹{total.toLocaleString()}</span>
                </div>
              </div>
            )}

            <button onClick={handleBook} className="btn-gold w-full py-3.5 rounded-xl text-sm font-semibold mt-4">
              Confirm Booking
            </button>

            <div className="flex items-center gap-2 mt-4 justify-center text-gray-600 text-xs">
              <Shield size={12} className="text-primary" />
              Fully insured · Free cancellation 24h before
            </div>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div className="mt-16">
          <h3 className="text-white text-xl font-bold mb-6">Similar {car.type}s</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {related.map(c => (
              <Link key={c.id} to={`/cars/${c.id}`} className="block group">
                <div className="bg-dark-700 border border-white/5 rounded-2xl overflow-hidden card-hover">
                  <img src={c.image} alt={c.name} className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="p-4">
                    <p className="text-gray-500 text-xs">{c.brand}</p>
                    <p className="text-white font-medium">{c.name}</p>
                    <p className="text-primary font-bold mt-1">₹{c.price.toLocaleString()}<span className="text-gray-600 text-xs font-normal">/day</span></p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
