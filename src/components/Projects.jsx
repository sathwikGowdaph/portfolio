import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projects = [
  {
    title: 'Task Manager',
    description: 'A responsive web application to create, update, and organize daily tasks. Designed with a clean UI and smooth task management for better productivity.',
    date: 'Jan 2025',
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    tech: ['React', 'Tailwind CSS', 'JavaScript'],
    github: '#',
    live: '#'
  },
  {
    title: 'AgriBot',
    description: 'Smart Pest Detection System, AI-based platform for early pest detection using image analysis. Helps farmers monitor crop health efficiently.',
    date: 'Sep 2025',
    image: 'https://images.unsplash.com/photo-1628045763529-6886e9cd6b9f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    tech: ['Python', 'AI/ML', 'React'],
    github: '#',
    live: '#'
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 relative bg-slate-800/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Projects</span></h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="glass-card rounded-2xl overflow-hidden group hover:-translate-y-2 transition-transform duration-300 border border-white/5 hover:border-emerald-500/30"
            >
              <div className="relative h-56 overflow-hidden">
                <div className="absolute inset-0 bg-blue-900/40 group-hover:bg-transparent transition-colors duration-500 z-10 block"></div>
                <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute top-4 right-4 z-20 bg-slate-900/80 backdrop-blur text-blue-300 text-xs font-bold px-3 py-1 border border-white/10 rounded-full">
                  {project.date}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-emerald-400 transition-all">{project.title}</h3>
                <p className="text-gray-300 text-sm mb-6 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="px-3 py-1 text-xs font-medium text-blue-300 bg-blue-500/10 rounded-full border border-blue-500/20">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-6 mt-auto">
                  <a href={project.github} className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 text-sm font-medium border border-transparent hover:border-white/20 px-4 py-2 rounded-lg bg-white/5">
                    <FaGithub className="text-lg" /> Source Code
                  </a>
                  <a href={project.live} className="text-emerald-400 hover:text-white transition-colors flex items-center gap-2 text-sm font-medium border border-transparent hover:border-emerald-500/20 px-4 py-2 rounded-lg bg-emerald-500/10">
                    <FaExternalLinkAlt /> Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
