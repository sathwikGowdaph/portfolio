import { motion } from 'framer-motion';
import { FaGraduationCap } from 'react-icons/fa';

const Education = () => {
  const educationData = [
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "NDRK First Grade College, Hassan",
      score: "CGPA: 8.5/10",
      year: "2024 – 2027",
    },
    {
      degree: "Pre-University Course (PUC)",
      institution: "Sri Rama PU College, Kalladka",
      score: "Percentage: 90.66%",
      year: "2022 – 2024",
    }
  ];

  return (
    <section id="education" className="py-20 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">My <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Education</span></h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-blue-500 before:to-transparent">
          {educationData.map((edu, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
            >
              {/* Timeline dot */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-900 group-hover:bg-blue-500 text-blue-500 group-hover:text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 transition-colors duration-300 z-10">
                <FaGraduationCap />
              </div>

              {/* Card */}
              <div className="glass-card w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl border border-white/5 hover:border-blue-500/30 transition-colors">
                <div className="flex flex-col mb-2">
                  <span className="text-blue-400 font-bold text-sm bg-blue-500/10 w-fit px-3 py-1 rounded-full border border-blue-500/20 mb-3">{edu.year}</span>
                  <h3 className="text-xl font-bold text-white">{edu.degree}</h3>
                  <h4 className="text-lg text-gray-300 mt-1">{edu.institution}</h4>
                </div>
                <p className="text-emerald-400 font-medium">{edu.score}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
