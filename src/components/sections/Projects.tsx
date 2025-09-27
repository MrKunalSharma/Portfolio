import { motion } from 'framer-motion';
import { ExternalLink, Github, TrendingUp } from 'lucide-react';
import { projects } from '../../data/portfolio';

const Projects = () => {
  return (
    <section className="py-20 px-4 max-w-7xl mx-auto">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600"
      >
        Featured Projects
      </motion.h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-purple-500/50 transition-colors group"
          >
            <h3 className="text-xl font-semibold mb-2 text-white group-hover:text-purple-400 transition-colors">
              {project.title}
            </h3>
            
            <p className="text-gray-400 mb-4 text-sm">{project.description}</p>
            
            {/* Metrics */}
            <div className="flex flex-wrap gap-2 mb-4">
              {Object.entries(project.metrics).map(([key, value]) => (
                <span key={key} className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full">
                  {key}: {value}
                </span>
              ))}
            </div>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tech.map(tech => (
                <span key={tech} className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded">
                  {tech}
                </span>
              ))}
            </div>

            {/* Impact */}
            <p className="text-sm text-green-400 mb-4 flex items-center gap-1">
              <TrendingUp size={14} />
              {project.impact}
            </p>

            {/* Links */}
            <div className="flex gap-3">
              <a href={project.github} target="_blank" rel="noopener noreferrer" 
                className="flex items-center gap-1 text-sm text-gray-400 hover:text-white transition-colors">
                <Github size={16} /> Code
              </a>
              {project.demo && (
                <a href={project.demo} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1 text-sm text-gray-400 hover:text-white transition-colors">
                  <ExternalLink size={16} /> Demo
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
