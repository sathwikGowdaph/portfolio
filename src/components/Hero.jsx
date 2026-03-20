import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaDownload } from 'react-icons/fa';

const Hero = () => {
  const roles = ["Web Developer", "BCA Student", "Problem Solver"];
  const [currentRole, setCurrentRole] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(intervalId);
  }, [roles.length]);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Background elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px] -z-10 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-600/20 rounded-full blur-[100px] -z-10 animate-pulse" style={{ animationDelay: "2s" }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 flex flex-col md:flex-row items-center justify-between">
        
        {/* Text Area */}
        <motion.div 
          className="flex-1 md:pr-12 text-center md:text-left z-10"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2 className="text-xl md:text-2xl text-blue-400 font-medium mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            Hello, I am
          </motion.h2>
          
          <motion.h1 className="text-5xl md:text-7xl font-extrabold text-white mb-4 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            Sathwik Gowda P H
          </motion.h1>
          
          <div className="h-10 mb-6">
             <motion.h3 
               key={currentRole}
               className="text-2xl md:text-3xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400"
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               exit={{ opacity: 0, y: -20 }}
               transition={{ duration: 0.5 }}
             >
               {roles[currentRole]}
             </motion.h3>
          </div>
          
          <motion.p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto md:mx-0"
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 0.8, duration: 0.8 }}
          >
            Motivated Web Developer seeking an entry-level role to apply front-end and back-end development skills, contribute to real-world projects, and continuously improve through collaborative development.
          </motion.p>
          
          {/* Buttons */}
          <motion.div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 mb-10"
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 1, duration: 0.5 }}
          >
            <a href="#projects" className="px-8 py-3 rounded-full bg-gradient-to-r from-blue-600 to-emerald-500 hover:from-blue-500 hover:to-emerald-400 text-white font-medium shadow-lg hover:shadow-blue-500/30 transition-all duration-300">
              View Projects
            </a>
            <a href="#contact" className="px-8 py-3 rounded-full border border-blue-500/50 hover:bg-blue-500/10 text-white font-medium transition-all duration-300 glass hover:border-blue-400">
              Contact Me
            </a>
            <a href="/resume-image.png" download="Sathwik_Gowda_Resume.png" className="px-8 py-3 rounded-full border border-gray-500 hover:border-gray-300 text-gray-300 hover:text-white font-medium flex items-center transition-all duration-300 glass hover:bg-white/5">
              <FaDownload className="mr-2" /> Download Resume
            </a>
          </motion.div>
          
          {/* Social Links */}
          <motion.div className="flex items-center justify-center md:justify-start gap-6"
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 1.2, duration: 0.8 }}
          >
            <a href="https://github.com/sathwikGowdaph" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-400 text-2xl transition-colors"><FaGithub /></a>
            <a href="https://linkedin.com/in/sathwik-gowda-ph" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-400 text-2xl transition-colors"><FaLinkedin /></a>
          </motion.div>
          
        </motion.div>
        
        {/* Image Area */}
        <motion.div 
           className="flex-1 mt-12 md:mt-0 flex justify-center z-10"
           initial={{ opacity: 0, scale: 0.8 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ delay: 0.4, duration: 0.8 }}
        >
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-blue-500/30 animate-[spin_10s_linear_infinite]"></div>
            <div className="absolute inset-4 rounded-full overflow-hidden border-4 border-slate-800 shadow-xl shadow-blue-900/40 bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center group relative">
               <img src="/profile.png" alt="Sathwik Gowda P H" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
               <div className="absolute inset-0 bg-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
