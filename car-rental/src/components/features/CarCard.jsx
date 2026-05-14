import { Link } from 'react-router-dom';
import { Star, Users, Fuel, Zap } from 'lucide-react';

export default function CarCard({ car }) {
  return (
    <div className="card-hover bg-dark-700 border border-white/5 rounded-2xl overflow-hidden group">
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={car.image}
          alt={car.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-700/80 to-transparent" />

        {/* Badge */}
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="bg-dark-900/80 backdrop-blur-sm text-xs text-gray-300 px-2.5 py-1 rounded-full border border-white/10">
            {car.type}
          </span>
          {car.featured && (
            <span className="bg-primary/20 text-primary text-xs px-2.5 py-1 rounded-full border border-primary/30">
              Featured
            </span>
          )}
        </div>

        {/* Rating */}
        <div className="absolute top-3 right-3 flex items-center gap-1 bg-dark-900/80 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/10">
          <Star size={11} className="text-primary fill-primary" />
          <span className="text-xs text-white font-medium">{car.rating}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="mb-3">
          <p className="text-gray-500 text-xs font-medium uppercase tracking-wider mb-1">{car.brand}</p>
          <h3 className="font-semibold text-white text-lg leading-tight">{car.name}</h3>
        </div>

        {/* Specs */}
        <div className="flex items-center gap-4 mb-4 py-3 border-y border-white/5">
          <div className="flex items-center gap-1.5 text-gray-400 text-xs">
            <Users size={13} className="text-primary" />
            {car.seats} seats
          </div>
          <div className="flex items-center gap-1.5 text-gray-400 text-xs">
            <Fuel size={13} className="text-primary" />
            {car.fuel}
          </div>
          <div className="flex items-center gap-1.5 text-gray-400 text-xs">
            <Zap size={13} className="text-primary" />
            {car.transmission}
          </div>
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-gray-500 text-xs">Starting from</span>
            <p className="text-white font-bold text-xl">
              ₹{car.price.toLocaleString()}
              <span className="text-gray-500 text-sm font-normal">/day</span>
            </p>
          </div>
          <Link
            to={`/cars/${car.id}`}
            className="btn-gold px-4 py-2.5 rounded-xl text-sm"
          >
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
}
