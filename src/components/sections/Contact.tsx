import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-4 max-w-4xl mx-auto">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600"
      >
        Get In Touch
      </motion.h2>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="bg-gray-800/30 backdrop-blur-sm rounded-xl p-8 border border-gray-700"
      >
        <p className="text-center text-gray-300 mb-8">
          I'm always interested in discussing new opportunities, collaborations, or just having a tech chat!
        </p>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <motion.a 
            href="mailto:kunalsharma13579kunals@gmail.com"
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-3 p-4 bg-gray-700/30 rounded-lg hover:bg-gray-700/50 transition-all"
          >
            <Mail className="text-blue-400" size={24} />
            <div>
              <p className="text-sm text-gray-400">Email</p>
              <p className="text-sm">kunalsharma13579kunals@gmail.com</p>
            </div>
          </motion.a>

          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-3 p-4 bg-gray-700/30 rounded-lg"
          >
            <Phone className="text-green-400" size={24} />
            <div>
              <p className="text-sm text-gray-400">Phone</p>
              <p className="text-sm">+91-639-339-2926</p>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-3 p-4 bg-gray-700/30 rounded-lg"
          >
            <MapPin className="text-purple-400" size={24} />
            <div>
              <p className="text-sm text-gray-400">Location</p>
              <p className="text-sm">Kanpur, India</p>
            </div>
          </motion.div>
        </div>

        <motion.div 
          className="text-center"
          whileHover={{ scale: 1.05 }}
        >
          <a 
            href="mailto:kunalsharma13579kunals@gmail.com"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-3 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all"
          >
            <Send size={20} />
            Send Message
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Contact;
