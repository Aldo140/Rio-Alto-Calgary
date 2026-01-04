
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 5000);
  };

  return (
    <div className="max-w-4xl mx-auto px-6 text-center">
      <h3 className="text-slate-400 text-sm uppercase tracking-widest font-semibold mb-4">
        Register Interest
      </h3>
      <h2 className="text-4xl md:text-5xl font-serif text-slate-900 mb-8">
        Inquire Today
      </h2>
      <p className="text-slate-500 mb-12 max-w-2xl mx-auto">
        Be the first to know about new floorplans, pricing releases, and availability at Rio Alto. Our leasing team is ready to assist you.
      </p>

      {submitted ? (
        <div className="bg-slate-900 text-white p-12 rounded-lg shadow-2xl animate-fade-in">
          <h3 className="text-3xl font-serif mb-4">Thank You</h3>
          <p className="text-slate-300">Your registration has been received. A representative will contact you shortly.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest font-bold text-slate-600">Full Name</label>
            <input 
              required
              type="text" 
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-slate-900 outline-none transition-colors"
              placeholder="Your Name"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest font-bold text-slate-600">Email Address</label>
            <input 
              required
              type="email" 
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-slate-900 outline-none transition-colors"
              placeholder="email@example.com"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>
          <div className="space-y-2 md:col-span-2">
            <label className="text-xs uppercase tracking-widest font-bold text-slate-600">Phone (Optional)</label>
            <input 
              type="tel" 
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-slate-900 outline-none transition-colors"
              placeholder="+1 (555) 000-0000"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
            />
          </div>
          <div className="space-y-2 md:col-span-2">
            <label className="text-xs uppercase tracking-widest font-bold text-slate-600">Your Message</label>
            <textarea 
              rows={4}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-slate-900 outline-none transition-colors resize-none"
              placeholder="How can we help you?"
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
            />
          </div>
          <div className="md:col-span-2 mt-4">
            <button 
              type="submit" 
              className="w-full py-5 bg-slate-900 text-white uppercase tracking-[0.3em] font-bold hover:bg-slate-800 transition-colors shadow-lg"
            >
              Submit Inquiry
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default Contact;
