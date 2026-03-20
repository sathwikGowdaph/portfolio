import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt, FaFileDownload } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent! (Mock)");
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-20 relative bg-slate-800/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Touch</span></h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h3 className="text-2xl font-semibold text-white mb-6">Contact Information</h3>
            <p className="text-gray-400 mb-8">
              Feel free to reach out for collaborations, job opportunities, or just a friendly chat. I will try to get back to you as soon as possible.
            </p>
            
            <div className="space-y-6">
              <a href="mailto:sathwikgowdaph@gmail.com" className="flex items-center gap-4 group cursor-pointer block">
                <div className="w-14 h-14 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-400 text-2xl border border-blue-500/20 group-hover:bg-blue-500 group-hover:text-white transition-all">
                  <FaEnvelope />
                </div>
                <div>
                  <h4 className="text-white font-medium group-hover:text-blue-400 transition-colors">Email Me</h4>
                  <p className="text-gray-400 text-sm">sathwikgowdaph@gmail.com</p>
                </div>
              </a>
              
              <a href="tel:+916362592566" className="flex items-center gap-4 group cursor-pointer block">
                <div className="w-14 h-14 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-400 text-2xl border border-emerald-500/20 group-hover:bg-emerald-500 group-hover:text-white transition-all">
                  <FaPhoneAlt />
                </div>
                <div>
                  <h4 className="text-white font-medium group-hover:text-emerald-400 transition-colors">Call Me</h4>
                  <p className="text-gray-400 text-sm">+91 63625 92566</p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-400 text-2xl border border-blue-500/20">
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <h4 className="text-white font-medium">Location</h4>
                  <p className="text-gray-400 text-sm">Hassan, Karnataka, India</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form & Additional Actions */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-6"
          >
            <form onSubmit={handleSubmit} className="glass-card p-8 rounded-2xl space-y-6 border border-white/5 shadow-xl shadow-black/50">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Your Name</label>
                <input 
                  type="text" 
                  id="name" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                  placeholder="John Doe"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Your Email</label>
                <input 
                  type="email" 
                  id="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                  placeholder="john@example.com"
                  required
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                <textarea 
                  id="message" 
                  rows="4"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors resize-none"
                  placeholder="How can I help you?"
                  required
                ></textarea>
              </div>
              <button 
                type="submit" 
                className="w-full bg-gradient-to-r from-blue-600 to-emerald-500 hover:from-blue-500 hover:to-emerald-400 text-white font-bold py-3 px-4 rounded-lg transition-all shadow-lg hover:shadow-blue-500/30"
              >
                Send Message
              </button>
            </form>

            <a href="/resume-image.png" download="Sathwik_Gowda_Resume.png" className="w-full glass p-5 rounded-2xl border border-blue-500/20 hover:bg-blue-500/10 flex items-center justify-center gap-3 text-blue-300 hover:text-white transition-all duration-300 shadow-md">
              <FaFileDownload className="text-xl" />
              <span className="font-bold tracking-wide">Download Official Resume</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
