import { motion } from 'framer-motion';
import { FaAward, FaCertificate, FaTrophy } from 'react-icons/fa';

const Certifications = () => {
  const certifications = [
    {
      title: 'Web Development Bootcamp',
      details: 'Full-stack web development: HTML, CSS, JavaScript',
      icon: <FaCertificate className="text-blue-400 text-4xl" />
    },
    {
      title: 'Responsive Web Design',
      details: 'freeCodeCamp — adaptive and accessible UI design',
      icon: <FaCertificate className="text-emerald-400 text-4xl" />
    }
  ];

  return (
    <section id="certifications" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Achievements Section */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">My <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Achievements</span></h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 mx-auto rounded-full mb-10"></div>
          
          <div className="max-w-3xl mx-auto">
             <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="glass-card p-8 rounded-2xl relative overflow-hidden border border-yellow-500/30 shadow-[0_0_30px_rgba(234,179,8,0.15)] group hover:-translate-y-1 transition-all"
             >
                <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                   <FaTrophy className="text-9xl text-yellow-500" />
                </div>
                <div className="relative z-10 flex flex-col items-center gap-4 md:flex-row md:justify-center md:text-left text-center">
                   <div className="bg-yellow-500/20 p-4 rounded-full border border-yellow-500/40 text-yellow-500 text-3xl">
                      <FaAward />
                   </div>
                   <div>
                      <h3 className="text-2xl font-bold text-white tracking-wide">1st Place</h3>
                      <p className="text-yellow-400 font-medium text-lg mt-1">24-Hour Online Dasara Hackathon</p>
                      <p className="text-gray-400 text-sm mt-1">Mipro EdTech Pvt. Ltd. • 2023</p>
                   </div>
                </div>
             </motion.div>
          </div>
        </motion.div>

        {/* Certifications Section */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Licenses & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Certifications</span></h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="glass p-8 rounded-2xl flex flex-col items-center text-center group hover:-translate-y-2 transition-all duration-300 border border-white/5 hover:border-blue-500/30"
            >
              <div className="mb-6 p-5 rounded-full bg-white/5 group-hover:scale-110 transition-transform duration-300 border border-white/10 group-hover:border-blue-500/50">
                {cert.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">{cert.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{cert.details}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
