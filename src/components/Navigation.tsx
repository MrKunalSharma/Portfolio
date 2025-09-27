import { motion } from 'framer-motion';
import { Home, FolderOpen, Code2, Mail } from 'lucide-react';

const Navigation = () => {
  const navItems = [
    { icon: <Home size={20} />, label: "Home", href: "#home" },
    { icon: <FolderOpen size={20} />, label: "Projects", href: "#projects" },
    { icon: <Code2 size={20} />, label: "Skills", href: "#skills" },
    { icon: <Mail size={20} />, label: "Contact", href: "#contact" }
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-40 bg-gray-900/80 backdrop-blur-md border-b border-gray-800"
    >
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <motion.span 
            className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600"
          >
            KS
          </motion.span>
          
          <div className="flex gap-6">
            {navItems.map(item => (
              <motion.a
                key={item.label}
                href={item.href}
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
              >
                {item.icon}
                <span className="hidden md:inline">{item.label}</span>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navigation;
