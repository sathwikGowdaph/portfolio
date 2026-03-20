import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-slate-950 py-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        <a href="#" className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400 mb-6">
          Sathwik Gowda P H
        </a>
        
        <div className="flex space-x-6 mb-8">
          <a href="https://github.com/sathwikGowdaph" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-400 hover:-translate-y-1 transition-all">
            <span className="sr-only">GitHub</span>
            <FaGithub className="h-6 w-6" />
          </a>
          <a href="https://linkedin.com/in/sathwik-gowda-ph" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-500 hover:-translate-y-1 transition-all">
            <span className="sr-only">LinkedIn</span>
            <FaLinkedin className="h-6 w-6" />
          </a>
        </div>
        
        <p className="text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Sathwik Gowda P H. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
