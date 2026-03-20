import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">About <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Me</span></h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-card p-8 rounded-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-emerald-500"></div>
            <h3 className="text-2xl font-semibold text-white mb-4">Professional Summary</h3>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Passionate about building efficient, scalable and visually engaging web applications. Strong foundation in front-end and back-end development, problem-solving, and collaborative project execution.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Eager to apply modern web technologies and best practices to deliver seamless digital experiences.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="glass p-6 rounded-xl border border-white/5 hover:border-blue-500/30 transition-colors">
              <h4 className="text-xl font-medium text-blue-400 mb-2">Career Objective</h4>
              <p className="text-gray-300 leading-relaxed">
                Motivated Web Developer (BCA) seeking an entry-level role to apply front-end and back-end development skills, contribute to real-world projects, and continuously improve through collaborative development and problem-solving.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mt-4">
               {[
                 { label: "Location", value: "Hassan, Karnataka" },
                 { label: "Degree", value: "BCA (2024-2027)" },
                 { label: "Email", value: "sathwikgowdaph@gmail.com" },
                 { label: "Phone", value: "+91 6362592566" }
               ].map((info, i) => (
                 <div key={i} className="glass p-4 rounded-lg flex flex-col justify-center">
                    <span className="text-gray-400 text-xs uppercase tracking-wider mb-1">{info.label}</span>
                    <span className="text-white text-sm font-medium">{info.value}</span>
                 </div>
               ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
