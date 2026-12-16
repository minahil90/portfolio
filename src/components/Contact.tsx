import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, MapPin, Send, CheckCircle2, Copy, Check } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Studies or Skills',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        subject: 'Studies or Skills',
        message: ''
      });
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 sm:py-32 px-6 sm:px-8 relative bg-[#0C0812] border-t border-white/10">
      {/* Background ambient lighting */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#B568E8]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] font-semibold text-[#8B43C7] mb-3">
            <span className="w-6 h-[1px] bg-[#8B43C7]"></span>
            <span>Initiate Dialogue</span>
            <span className="w-6 h-[1px] bg-[#8B43C7]"></span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-normal tracking-tight text-[#F7F2FC] mb-4 leading-tight">
            CONTACT <span className="italic text-[#8B43C7]">ME</span>
          </h2>
          <p className="text-[#C4B7D1] text-sm sm:text-base max-w-xl mx-auto font-sans leading-relaxed">For questions about my studies or skills, please send me a message.</p>
        </div>

        {/* Grid: Direct Contact Info + Interactive Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Direct Info & Social Presence */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Primary Email Card with Quick Copy */}
            <div className="bg-[#17111F]/90 p-6 sm:p-8 rounded-2xl border border-white/10 relative overflow-hidden shadow-xs">
              <div className="w-12 h-12 rounded-xl bg-[#241831] border border-white/5 flex items-center justify-center text-[#8B43C7] mb-4">
                <Mail className="w-6 h-6" />
              </div>
              <span className="text-[10px] uppercase tracking-wider text-[#A897B8] font-semibold block mb-1">Direct Email</span>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="text-base sm:text-lg font-serif text-[#F7F2FC] hover:text-[#8B43C7] transition-colors break-all"
                >
                  {PERSONAL_INFO.email}
                </a>
                <button
                  onClick={handleCopyEmail}
                  id="contact-copy-email-btn"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#241831] hover:bg-[#8B43C7] hover:text-white border border-white/10 text-xs text-[#D5C9E0] transition-all cursor-pointer shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#B568E8]" />
                      <span className="text-[#B568E8] font-semibold">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#8B43C7]" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Location */}
            <div className="bg-[#17111F]/90 p-6 rounded-2xl border border-white/10 flex items-center justify-between shadow-xs">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#241831] border border-white/5 flex items-center justify-center text-[#D5C9E0]">
                  <MapPin className="w-5 h-5 text-[#8B43C7]" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#A897B8] block">Based In</span>
                  <span className="text-sm font-semibold text-[#F7F2FC]">{PERSONAL_INFO.location}</span>
                </div>
              </div>
            </div>

          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#17111F]/90 p-8 sm:p-10 rounded-2xl border border-white/10 relative shadow-xs">
              <h3 className="text-2xl font-serif text-[#F7F2FC] mb-2">
                Send a Direct Message
              </h3>
              <p className="text-xs sm:text-sm text-[#C4B7D1] mb-8">
                Use the form below to prepare your message.
              </p>

              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="p-8 text-center bg-[#0C0812] rounded-2xl border border-[#8B43C7]/40 flex flex-col items-center"
                  >
                    <div className="w-14 h-14 rounded-full bg-[#241831] border border-[#8B43C7] flex items-center justify-center text-[#8B43C7] mb-4 shadow-sm">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h4 className="text-2xl font-serif text-[#F7F2FC] mb-2">
                      Message Received
                    </h4>
                    <p className="text-xs sm:text-sm text-[#C4B7D1] max-w-md mb-6 leading-relaxed">
                      Thank you for reaching out! Your message details are ready. For a direct response, email me using the address above.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="px-6 py-2.5 rounded-full bg-[#8B43C7] hover:bg-[#B568E8] text-white font-semibold text-[10px] uppercase tracking-wider transition-all cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Name & Email Fields */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-[#D5C9E0] mb-2">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          id="contact-name-input"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Eleanor Vance"
                          className="w-full px-4 py-3 rounded-xl bg-[#0C0812] border border-white/15 text-[#F7F2FC] placeholder:text-[#9382A7] text-sm focus:outline-none focus:border-[#8B43C7] focus:ring-1 focus:ring-[#8B43C7] transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-[#D5C9E0] mb-2">
                          Your Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          id="contact-email-input"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="e.g. eleanor@example.com"
                          className="w-full px-4 py-3 rounded-xl bg-[#0C0812] border border-white/15 text-[#F7F2FC] placeholder:text-[#9382A7] text-sm focus:outline-none focus:border-[#8B43C7] focus:ring-1 focus:ring-[#8B43C7] transition-colors"
                        />
                      </div>
                    </div>

                    {/* Inquiry Type / Subject */}
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-[#D5C9E0] mb-2">
                        Inquiry Nature
                      </label>
                      <select
                        id="contact-subject-select"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#0C0812] border border-white/15 text-[#F7F2FC] text-sm focus:outline-none focus:border-[#8B43C7] focus:ring-1 focus:ring-[#8B43C7] transition-colors cursor-pointer"
                      >
                        <option value="Studies or Skills" className="bg-[#17111F]">Studies or Skills</option>


                        <option value="General Inquiry" className="bg-[#17111F]">General Conversation & Mentorship</option>
                      </select>
                    </div>

                    {/* Message Body */}
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-[#D5C9E0] mb-2">
                        Your Message *
                      </label>
                      <textarea
                        required
                        rows={5}
                        id="contact-message-textarea"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Share details regarding your opportunity, project timeline, or questions..."
                        className="w-full px-4 py-3 rounded-xl bg-[#0C0812] border border-white/15 text-[#F7F2FC] placeholder:text-[#9382A7] text-sm focus:outline-none focus:border-[#8B43C7] focus:ring-1 focus:ring-[#8B43C7] transition-colors resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      id="contact-submit-btn"
                      className="w-full py-4 rounded-full bg-[#8B43C7] hover:bg-[#B568E8] text-white font-bold text-[10px] uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 shadow-xs hover:shadow-md cursor-pointer disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-2">
                          <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Sending Message...
                        </span>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
