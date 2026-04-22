import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function JoinClubPage() {
  const [formData, setFormData] = useState({ fullName: '', email: '', password: '' });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });

    if (!formData.fullName || !formData.email || !formData.password) {
      setStatus({ type: 'error', message: 'Please fill in all fields.' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus({ type: 'error', message: 'Please enter a valid email address.' });
      return;
    }

    if (formData.password.length < 6) {
      setStatus({ type: 'error', message: 'Password must be at least 6 characters long.' });
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setFormData({ fullName: '', email: '', password: '' });
      setStatus({ type: 'success', message: 'Welcome to the Club! Your account has been created.' });
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <div className="relative min-h-[80vh] flex flex-col items-center justify-center py-20 px-4">
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-500/10 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-[120px] pointer-events-none z-0"></div>

      <div className="glass-panel w-full max-w-md rounded-[2rem] p-8 relative z-10 animate-fade-in border border-white/10 bg-white/[0.03] shadow-2xl">
        <div className="text-center mb-8">
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-red-500 mb-2 block">Exclusive Access</span>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-sand mb-2">JOIN THE <span className="text-red-500">CLUB</span></h1>
          <p className="text-white/60 text-sm">Unlock premium nutrition protocols, customized meal plans, and elite fitness guidance.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <div>
            <label htmlFor="fullName" className="block text-xs font-bold text-white/50 uppercase tracking-wider mb-2">Full Name</label>
            <input 
              type="text" 
              id="fullName" 
              name="fullName" 
              value={formData.fullName}
              onChange={handleChange}
              required 
              placeholder="John Doe" 
              className="w-full rounded-xl px-4 py-3 text-sm bg-black/40 border border-white/10 text-white placeholder-white/20 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500 transition-all"
            />
          </div>
          
          <div>
            <label htmlFor="email" className="block text-xs font-bold text-white/50 uppercase tracking-wider mb-2">Email Address</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              value={formData.email}
              onChange={handleChange}
              required 
              placeholder="john@example.com" 
              className="w-full rounded-xl px-4 py-3 text-sm bg-black/40 border border-white/10 text-white placeholder-white/20 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500 transition-all"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-xs font-bold text-white/50 uppercase tracking-wider mb-2">Password</label>
            <input 
              type="password" 
              id="password" 
              name="password" 
              value={formData.password}
              onChange={handleChange}
              required 
              placeholder="••••••••" 
              minLength="6"
              className="w-full rounded-xl px-4 py-3 text-sm bg-black/40 border border-white/10 text-white placeholder-white/20 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500 transition-all"
            />
          </div>

          {status.message && (
            <div className={`text-sm font-semibold text-center py-2 rounded-lg mt-4 border ${
              status.type === 'error' ? 'bg-red-500/20 text-red-400 border-red-500/50' : 'bg-green-500/20 text-green-400 border-green-500/50'
            }`}>
              {status.message}
            </div>
          )}

          <button 
            type="submit" 
            disabled={isSubmitting}
            className={`w-full bg-red-500 hover:bg-red-600 text-white font-black text-sm uppercase tracking-widest py-4 rounded-xl transition-all flex justify-center items-center gap-2 mt-6 ${
              isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:shadow-[0_10px_30px_rgba(239,68,68,0.4)] hover:-translate-y-1'
            }`}
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Processing...</span>
              </>
            ) : (
              <>
                <span>Join Now</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                </svg>
              </>
            )}
          </button>
          
          <p className="text-center text-xs text-white/40 mt-6">
            By joining, you agree to our <Link to="#" className="text-white hover:text-red-500 transition-colors underline">Terms of Service</Link> and <Link to="#" className="text-white hover:text-red-500 transition-colors underline">Privacy Policy</Link>.
          </p>
        </form>
      </div>
    </div>
  );
}
