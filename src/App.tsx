import Hero from './components/sections/Hero';
import Projects from './components/sections/Projects';
import Skills from './components/sections/Skills';
import Contact from './components/sections/Contact';
import Navigation from './components/Navigation';
import AiChat from './components/AiChat';

function App() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Navigation />
      <div id="home"><Hero /></div>
      <div id="projects"><Projects /></div>
      <div id="skills"><Skills /></div>
      <Contact />
      <AiChat />
      
      {/* Footer */}
      <footer className="text-center py-6 text-gray-500 border-t border-gray-800">
        <p>© 2024 Kunal Sharma. Built with React & TypeScript.</p>
      </footer>
    </div>
  )
}

export default App;
