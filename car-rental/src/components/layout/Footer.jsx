import { Link } from 'react-router-dom';
import { Car, Instagram, Twitter, Facebook, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-dark-800 border-t border-white/5 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Car size={16} className="text-dark-900" />
              </div>
              <span className="font-bold text-lg">Car<span className="text-primary">Rental</span></span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-5">
              Premium car rental experience. Luxury vehicles, seamless booking, unforgettable journeys.
            </p>
            <div className="flex gap-3">
              {[Instagram, Twitter, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-lg bg-dark-600 border border-white/5 flex items-center justify-center text-gray-500 hover:text-primary hover:border-primary/30 transition-all">
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'Our Fleet', 'About Us', 'Contact', 'Blog'].map(item => (
                <li key={item}>
                  <a href="#" className="text-gray-500 text-sm hover:text-primary transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Car Types */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm">Car Categories</h4>
            <ul className="space-y-3">
              {['Luxury Sedans', 'Premium SUVs', 'Sports Cars', 'Electric Vehicles', 'Executive Class'].map(item => (
                <li key={item}>
                  <a href="#" className="text-gray-500 text-sm hover:text-primary transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-gray-500 text-sm">
                <MapPin size={15} className="text-primary mt-0.5 shrink-0" />
                MG Road, Bangalore, Karnataka 560001
              </li>
              <li className="flex items-center gap-3 text-gray-500 text-sm">
                <Phone size={15} className="text-primary shrink-0" />
                +91 98765 43210
              </li>
              <li className="flex items-center gap-3 text-gray-500 text-sm">
                <Mail size={15} className="text-primary shrink-0" />
                hello@carrental.in
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-xs">© 2025 CarRental. All rights reserved.</p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(item => (
              <a key={item} href="#" className="text-gray-600 text-xs hover:text-gray-400 transition-colors">{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
