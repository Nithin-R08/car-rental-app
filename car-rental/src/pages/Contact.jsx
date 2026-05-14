import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handle = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 pt-28 pb-20">
      <div className="text-center mb-14">
        <p className="text-primary text-xs font-semibold uppercase tracking-widest mb-3">Get In Touch</p>
        <h1 className="text-4xl font-bold text-white mb-3">Contact Us</h1>
        <p className="text-gray-400">We're here to help. Send us a message and we'll get back to you shortly.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Info */}
        <div className="space-y-4">
          {[
            { icon: Phone, title: 'Call Us', lines: ['+91 98765 43210', '+91 98765 43211'] },
            { icon: Mail, title: 'Email Us', lines: ['hello@carrental.in', 'support@carrental.in'] },
            { icon: MapPin, title: 'Visit Us', lines: ['MG Road, Bangalore', 'Karnataka 560001'] },
            { icon: Clock, title: 'Working Hours', lines: ['Mon–Sat: 8AM – 8PM', 'Sun: 10AM – 5PM'] },
          ].map(({ icon: Icon, title, lines }) => (
            <div key={title} className="bg-dark-700 border border-white/5 rounded-2xl p-5 flex gap-4">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                <Icon size={16} className="text-primary" />
              </div>
              <div>
                <p className="text-white font-medium text-sm mb-1">{title}</p>
                {lines.map(l => <p key={l} className="text-gray-500 text-xs">{l}</p>)}
              </div>
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="lg:col-span-2">
          {sent ? (
            <div className="bg-dark-700 border border-white/5 rounded-2xl p-12 text-center">
              <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle size={32} className="text-green-400" />
              </div>
              <h3 className="text-white font-semibold text-xl mb-2">Message Sent!</h3>
              <p className="text-gray-400 text-sm">We'll get back to you at <span className="text-primary">{form.email}</span> within 24 hours.</p>
              <button onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }); }} className="mt-6 text-primary text-sm hover:underline">Send another message</button>
            </div>
          ) : (
            <div className="bg-dark-700 border border-white/5 rounded-2xl p-7">
              <h3 className="text-white font-semibold text-lg mb-6">Send a Message</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-gray-400 text-xs block mb-1.5">Full Name *</label>
                    <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your name"
                      className="w-full bg-dark-800 border border-white/5 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-primary/40 transition-colors placeholder-gray-600" />
                  </div>
                  <div>
                    <label className="text-gray-400 text-xs block mb-1.5">Email *</label>
                    <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@email.com"
                      className="w-full bg-dark-800 border border-white/5 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-primary/40 transition-colors placeholder-gray-600" />
                  </div>
                </div>
                <div>
                  <label className="text-gray-400 text-xs block mb-1.5">Subject</label>
                  <input value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} placeholder="How can we help?"
                    className="w-full bg-dark-800 border border-white/5 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-primary/40 transition-colors placeholder-gray-600" />
                </div>
                <div>
                  <label className="text-gray-400 text-xs block mb-1.5">Message *</label>
                  <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Write your message..."
                    rows={5} className="w-full bg-dark-800 border border-white/5 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-primary/40 transition-colors placeholder-gray-600 resize-none" />
                </div>
                <button onClick={handle} className="btn-gold w-full py-3.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2">
                  <Send size={15} /> Send Message
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
