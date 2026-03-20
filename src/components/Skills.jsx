import { motion } from 'framer-motion';
import { FaHtml5, FaCss3Alt, FaJs, FaPython, FaJava, FaReact, FaDatabase, FaTools, FaCode } from 'react-icons/fa';
import { SiMongodb, SiMysql, SiGithub } from 'react-icons/si';

const Categories = [
  {
    title: "Languages & Frontend",
    icon: <FaHtml5 className="text-[#E34F26]" />,
    skills: [
      { name: "HTML", percent: 90 },
      { name: "CSS", percent: 85 },
      { name: "JavaScript", percent: 80 }
    ]
  },
  {
    title: "Programming",
    icon: <FaCode className="text-[#00599C]" />,
    skills: [
      { name: "C / C++", percent: 75 },
      { name: "C#", percent: 70 },
      { name: "Python", percent: 80 },
      { name: "Java", percent: 70 }
    ]
  },
  {
    title: "Databases",
    icon: <SiMysql className="text-[#4479A1]" />,
    skills: [
      { name: "MySQL", percent: 85 },
      { name: "MongoDB", percent: 75 }
    ]
  },
  {
    title: "APIs",
    icon: <FaDatabase className="text-[#61DAFB]" />,
    skills: [
      { name: "REST APIs", percent: 80 },
      { name: "API Integration", percent: 75 }
    ]
  },
  {
    title: "Tools",
    icon: <FaTools className="text-gray-400" />,
    skills: [
      { name: "GitHub", percent: 85 },
      { name: "VS Code", percent: 90 }
    ]
  },
  {
    title: "Other",
    icon: <FaReact className="text-[#61DAFB]" />,
    skills: [
      { name: "Responsive Web Design", percent: 85 },
      { name: "Python data-handling basics", percent: 70 }
    ]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 relative bg-slate-800/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Skills</span></h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Categories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="glass p-6 rounded-2xl flex flex-col hover:bg-white/5 transition-all group border border-white/5 hover:border-blue-500/30"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="text-3xl bg-white/5 p-3 rounded-xl group-hover:scale-110 transition-transform duration-300">
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold text-white">{category.title}</h3>
              </div>
              
              <div className="space-y-4">
                {category.skills.map((skill, idx) => (
                   <div key={idx}>
                     <div className="flex justify-between mb-1">
                       <span className="text-sm font-medium text-gray-300">{skill.name}</span>
                       <span className="text-sm font-medium text-blue-400">{skill.percent}%</span>
                     </div>
                     <div className="w-full bg-slate-700 h-2 rounded-full overflow-hidden">
                       <motion.div 
                         className="h-full bg-gradient-to-r from-blue-500 to-emerald-400"
                         initial={{ width: 0 }}
                         whileInView={{ width: `${skill.percent}%` }}
                         viewport={{ once: true }}
                         transition={{ delay: 0.3 + idx * 0.1, duration: 0.8 }}
                       ></motion.div>
                     </div>
                   </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
