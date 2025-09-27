import { motion } from 'framer-motion';
import { Code2, Brain, Wrench, Trophy } from 'lucide-react';
import { skills } from '../../data/portfolio';

const Skills = () => {
  const categories = [
    { 
      title: "Languages", 
      items: skills.languages, 
      icon: <Code2 size={24} />,
      color: "from-blue-400 to-blue-600" 
    },
    { 
      title: "Machine Learning", 
      items: skills.ml, 
      icon: <Brain size={24} />,
      color: "from-purple-400 to-purple-600" 
    },
    { 
      title: "Tools & Frameworks", 
      items: skills.tools, 
      icon: <Wrench size={24} />,
      color: "from-green-400 to-green-600" 
    },
    { 
      title: "DSA Achievements", 
      items: skills.dsa, 
      icon: <Trophy size={24} />,
      color: "from-yellow-400 to-yellow-600" 
    }
  ];

  return (
    <section className="py-20 px-4 max-w-7xl mx-auto">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600"
      >
        Technical Skills
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-8">
        {categories.map((category, idx) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-gray-800/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700"
          >
            <div className={`flex items-center gap-3 mb-4 text-transparent bg-clip-text bg-gradient-to-r ${category.color}`}>
              {category.icon}
              <h3 className="text-xl font-semibold">{category.title}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {category.items.map(item => (
                <motion.span
                  key={item}
                  whileHover={{ scale: 1.05 }}
                  className="px-3 py-1.5 bg-gray-700/50 rounded-lg text-sm text-gray-300 hover:text-white hover:bg-gray-700 transition-all"
                >
                  {item}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
