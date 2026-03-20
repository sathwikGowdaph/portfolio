import { motion } from 'framer-motion';
import { FaFileDownload, FaFileAlt } from 'react-icons/fa';

const Resume = () => {
  return (
    <section id="resume" className="py-20 relative bg-slate-800/20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">My <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Resume</span></h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 mx-auto rounded-full"></div>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
           className="glass-card p-6 md:p-10 rounded-3xl flex flex-col items-center border border-white/5"
        >
          <div className="w-full max-w-3xl border border-white/10 rounded-lg overflow-hidden mb-8 shadow-2xl relative group">
             <img src="/resume-image.png" alt="Sathwik Gowda Resume" className="w-full h-auto object-contain bg-white/5" />
             <div className="absolute inset-0 bg-blue-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <a href="/resume-image.png" download="Sathwik_Gowda_Resume.png" className="glass px-6 py-3 rounded-full text-white font-bold flex items-center gap-2 hover:bg-blue-500/40 transition-colors">
                  <FaFileDownload /> Click to Download
                </a>
             </div>
          </div>

          <a href="/resume-image.png" download="Sathwik_Gowda_Resume.png" className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white bg-gradient-to-r from-blue-600 to-emerald-500 rounded-full hover:from-blue-500 hover:to-emerald-400 transition-all shadow-lg hover:shadow-blue-500/50 hover:-translate-y-1">
            <FaFileDownload className="mr-3 text-xl" /> Download Resume
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Resume;
