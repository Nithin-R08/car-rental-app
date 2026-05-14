import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Car, Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';

export default function Login() {
  const [tab, setTab] = useState('login');
  const [showPass, setShowPass] = useState(false);
  const [form, setForm] = useState({ email: '', password: '', name: '' });
  const navigate = useNavigate();

  const handle = (e) => {
    e.preventDefault();
    navigate('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center mx-auto mb-4">
            <Car size={22} className="text-dark-900" />
          </div>
          <h1 className="text-2xl font-bold text-white">
            {tab === 'login' ? 'Welcome Back' : 'Create Account'}
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            {tab === 'login' ? 'Sign in to manage your bookings' : 'Join 50,000+ happy customers'}
          </p>
        </div>

        {/* Tabs */}
        <div className="flex bg-dark-700 border border-white/5 rounded-xl p-1 mb-6">
          {['login', 'register'].map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${tab === t ? 'bg-primary text-dark-900' : 'text-gray-500 hover:text-white'}`}
            >
              {t === 'login' ? 'Sign In' : 'Register'}
            </button>
          ))}
        </div>

        {/* Form */}
        <div className="bg-dark-700 border border-white/5 rounded-2xl p-7 space-y-4">
          {tab === 'register' && (
            <div>
              <label className="text-gray-400 text-xs font-medium block mb-1.5">Full Name</label>
              <input
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                placeholder="Your full name"
                className="w-full bg-dark-800 border border-white/5 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-primary/40 transition-colors placeholder-gray-600"
              />
            </div>
          )}

          <div>
            <label className="text-gray-400 text-xs font-medium block mb-1.5">Email Address</label>
            <div className="relative">
              <Mail size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" />
              <input
                type="email"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                placeholder="you@email.com"
                className="w-full bg-dark-800 border border-white/5 rounded-xl pl-10 pr-4 py-3 text-white text-sm outline-none focus:border-primary/40 transition-colors placeholder-gray-600"
              />
            </div>
          </div>

          <div>
            <label className="text-gray-400 text-xs font-medium block mb-1.5">Password</label>
            <div className="relative">
              <Lock size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" />
              <input
                type={showPass ? 'text' : 'password'}
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••"
                className="w-full bg-dark-800 border border-white/5 rounded-xl pl-10 pr-10 py-3 text-white text-sm outline-none focus:border-primary/40 transition-colors placeholder-gray-600"
              />
              <button onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-white">
                {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
          </div>

          {tab === 'login' && (
            <div className="flex justify-end">
              <a href="#" className="text-primary text-xs hover:underline">Forgot password?</a>
            </div>
          )}

          <button onClick={handle} className="btn-gold w-full py-3.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 mt-2">
            {tab === 'login' ? 'Sign In' : 'Create Account'}
            <ArrowRight size={15} />
          </button>

          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5" /></div>
            <div className="relative flex justify-center text-xs text-gray-600 bg-dark-700 px-3 w-fit mx-auto">or continue with</div>
          </div>

          <button className="w-full bg-dark-800 border border-white/5 text-gray-300 py-3 rounded-xl text-sm hover:border-white/15 transition-colors flex items-center justify-center gap-2">
            <span className="text-base">G</span> Google
          </button>
        </div>

        <p className="text-center text-gray-600 text-xs mt-6">
          {tab === 'login' ? "Don't have an account? " : 'Already have an account? '}
          <button onClick={() => setTab(tab === 'login' ? 'register' : 'login')} className="text-primary hover:underline">
            {tab === 'login' ? 'Register here' : 'Sign in'}
          </button>
        </p>
      </div>
    </div>
  );
}
