import React, { useState } from 'react';
import { Phone, Mail, Linkedin, Github, Send, CheckCircle2 } from 'lucide-react';

export function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setForm({ name: '', email: '', subject: '', message: '' });
    }, 2000);
  };

  return (
    <div className="w-full relative py-12 md:py-0 text-left">
      {/* Header Section */}
      <section className="space-y-4 mb-16">
        <div className="flex items-center gap-4 text-brand-green/80">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#b5d0fd]">ALIGNMENT & COLLABORATION</span>
          <div className="h-[1px] w-20 bg-[#b5d0fd] opacity-30"></div>
        </div>
        <h1 className="font-serif text-5xl md:text-6xl text-white font-light tracking-wide">Contact &amp; <span className="text-brand-green italic font-normal">Strategic Alignment</span></h1>
        <p className="font-serif text-lg md:text-xl text-white/80 italic font-light max-w-2xl border-l-2 border-brand-green pl-6 py-2 leading-relaxed tracking-wide">
          "Let's bridges the gap between deep analytical system designs and high-level strategic business success. Reach out to coordinate initiatives, consult on technology products, or discuss leadership opportunities."
        </p>

        {/* Subtle Horizontal Divider Line */}
        <div className="w-full flex items-center justify-center pt-8 opacity-40">
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-brand-green/30 to-brand-green/60" />
          <div className="w-1.5 h-1.5 bg-brand-green rotate-45 mx-4 shrink-0 shadow-[0_0_8px_#00df89]" />
          <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-brand-green/30 to-brand-green/60" />
        </div>
      </section>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left column: Contact Info (5 cols) */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-brand-surface/40 backdrop-blur-md border border-brand-border p-8 relative overflow-hidden text-left shadow-[0_0_50px_rgba(255,255,255,0.02)]">
            <h2 className="font-mono text-xs text-brand-green tracking-[0.2em] mb-8 uppercase">DIRECT CONTACTS</h2>
            
            <div className="space-y-6">
              <a href="tel:+919444800879" className="flex items-center space-x-6 group">
                <div className="w-10 h-10 rounded-full border border-brand-border flex items-center justify-center group-hover:border-brand-red transition-all">
                  <Phone size={18} className="text-brand-red group-hover:scale-110 transition-transform" />
                </div>
                <div>
                  <p className="font-mono text-[9px] text-gray-500 tracking-wider">VOICE & DIRECT</p>
                  <p className="font-mono text-sm tracking-wider text-gray-200 group-hover:text-white transition-colors">+91 9444800879</p>
                </div>
              </a>
              
              <a href="mailto:annmonigeorge05@gmail.com" className="flex items-center space-x-6 group">
                <div className="w-10 h-10 rounded-full border border-brand-border flex items-center justify-center group-hover:border-brand-green transition-all">
                  <Mail size={18} className="text-brand-green group-hover:scale-110 transition-transform" />
                </div>
                <div>
                  <p className="font-mono text-[9px] text-gray-500 tracking-wider">ELECTRONIC MAIL</p>
                  <p className="font-mono text-sm tracking-widest text-gray-200 group-hover:text-white transition-colors">annmonigeorge05@gmail.com</p>
                </div>
              </a>

              <a href="https://wa.me/919444800879" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-6 group">
                <div className="w-10 h-10 rounded-full border border-brand-border flex items-center justify-center group-hover:border-[#25D366] transition-all">
                  <svg className="w-[18px] h-[18px] text-[#25D366] group-hover:scale-110 transition-transform fill-current" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.022-.08-.115-.188-.308-.285-.193-.097-1.14-.563-1.317-.627-.177-.064-.306-.097-.437.1-.131.197-.507.637-.621.765-.114.128-.228.144-.421.048-.193-.097-.813-.299-1.548-.956-.572-.51-1.018-1.141-1.13-1.334-.112-.193-.012-.297.084-.393.087-.087.193-.228.29-.342.096-.114.128-.193.193-.321.065-.128.032-.241-.016-.338-.048-.097-.437-1.053-.598-1.442-.157-.384-.314-.332-.43-.338-.11-.006-.237-.008-.364-.008-.128 0-.336.048-.512.241-.177.193-.674.659-.674 1.605s.689 1.86 .787 1.988c.097.128 1.35 2.06 3.27 2.891.457.197.813.314 1.091.402.459.146.877.125 1.208.076.369-.055 1.14-.467 1.301-.918.16-.451.16-.838.112-.919zM12.004 0C5.38 0 0 5.38 0 12c0 2.115.55 4.101 1.513 5.834L.014 24l6.303-1.654C7.946 23.238 9.9.004 12.004.004c6.621 0 12-5.38 12-12s-5.38-12-12-12zm.001 21.844c-1.907 0-3.77-.512-5.394-1.48l-.387-.23-3.743.981.998-3.647-.252-.4A9.815 9.815 0 0 1 2.16 12c0-5.426 4.414-9.842 9.842-9.842s9.842 4.416 9.842 9.842-4.414 9.842-9.842 9.842z"/>
                  </svg>
                </div>
                <div>
                  <p className="font-mono text-[9px] text-gray-500 tracking-wider">WHATSAPP CHAT</p>
                  <p className="font-mono text-sm tracking-wider text-gray-200 group-hover:text-white transition-colors">Direct WhatsApp</p>
                </div>
              </a>
            </div>
          </div>

          <div className="bg-brand-surface/40 backdrop-blur-md border border-brand-border p-8 relative overflow-hidden text-left shadow-[0_0_50px_rgba(255,255,255,0.02)]">
            <h2 className="font-mono text-xs text-brand-green tracking-[0.2em] mb-8 uppercase">PROFESSIONAL PROFILES</h2>
            
            <div className="space-y-6">
              <a href="https://www.linkedin.com/in/ann-moni-george-2b3b4b34b/" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-6 group">
                <div className="w-10 h-10 rounded-full border border-brand-border flex items-center justify-center group-hover:border-brand-green transition-all">
                  <Linkedin size={18} className="text-brand-green group-hover:scale-110 transition-transform" />
                </div>
                <div>
                  <p className="font-mono text-[9px] text-gray-500 tracking-wider">BUSINESS NETWORK</p>
                  <p className="font-mono text-sm tracking-wider text-gray-200 group-hover:text-white transition-colors">LinkedIn Profile</p>
                </div>
              </a>

              <a href="https://github.com/annmonigeorge2112" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-6 group">
                <div className="w-10 h-10 rounded-full border border-brand-border flex items-center justify-center group-hover:border-brand-green transition-all">
                  <Github size={18} className="text-brand-green group-hover:scale-110 transition-transform" />
                </div>
                <div>
                  <p className="font-mono text-[9px] text-gray-500 tracking-wider">PROJECT DEPOT</p>
                  <p className="font-mono text-sm tracking-wider text-gray-200 group-hover:text-white transition-colors">GitHub Profile</p>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Right column: Message Form (7 cols) */}
        <div className="lg:col-span-7">
          <div className="bg-brand-surface/40 backdrop-blur-md border border-brand-border p-8 md:p-12 shadow-[0_0_50px_rgba(0,0,0,0.3)]">
            <h2 className="font-mono text-xs text-brand-green tracking-[0.2em] mb-8 uppercase">SEND A STRATEGIC INQUIRY</h2>
            
            {submitted ? (
              <div className="py-16 text-center space-y-4">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-green/10 border border-brand-green/30 text-brand-green mb-4">
                  <CheckCircle2 size={32} />
                </div>
                <h3 className="font-serif text-2xl text-white">Message Dispatched</h3>
                <p className="font-serif text-base text-white/60 italic max-w-sm mx-auto">
                  "Your dispatch has been successfully initialized and sent. Thank you for your leadership alignment."
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block font-mono text-[10px] text-gray-400 tracking-widest uppercase">Your Name</label>
                    <input 
                      type="text" 
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-[#1a1b1b]/50 border border-brand-border px-4 py-3 font-serif text-base text-white focus:outline-none focus:border-brand-green/50 transition-colors"
                      placeholder="e.g. Eleanor Vance"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block font-mono text-[10px] text-gray-400 tracking-widest uppercase">Email Address</label>
                    <input 
                      type="email" 
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-[#1a1b1b]/50 border border-brand-border px-4 py-3 font-serif text-base text-white focus:outline-none focus:border-brand-green/50 transition-colors"
                      placeholder="e.g. eleanor@corporate.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block font-mono text-[10px] text-gray-400 tracking-widest uppercase">Subject</label>
                  <input 
                    type="text" 
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full bg-[#1a1b1b]/50 border border-brand-border px-4 py-3 font-serif text-base text-white focus:outline-none focus:border-brand-green/50 transition-colors"
                    placeholder="e.g. Strategic Synergy & Business Consultation"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block font-mono text-[10px] text-gray-400 tracking-widest uppercase">Message Description</label>
                  <textarea 
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-[#1a1b1b]/50 border border-brand-border px-4 py-3 font-serif text-base text-white focus:outline-none focus:border-brand-green/50 transition-colors resize-none"
                    placeholder="Type your message details here..."
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full bg-brand-green hover:bg-brand-green/90 text-black font-mono text-xs font-bold py-4 tracking-[0.2em] uppercase transition-all flex items-center justify-center space-x-3 cursor-none"
                >
                  <Send size={14} />
                  <span>DISPATCH MESSAGE</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
