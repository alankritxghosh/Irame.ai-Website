import { Calendar } from 'lucide-react';
import { motion } from 'motion/react';

interface StickyCTAProps {
  onDemoClick: () => void;
}

export function StickyCTA({ onDemoClick }: StickyCTAProps) {
  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
      className="fixed bottom-0 left-0 right-0 z-40 bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-800 shadow-2xl animate-gradient"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-white text-center sm:text-left">
            <p className="font-semibold">Ready to transform your audit process?</p>
            <p className="text-purple-100 text-sm">Join 150+ enterprise teams automating compliance</p>
          </div>
          <motion.button
            onClick={onDemoClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-2 px-6 py-3 bg-white text-purple-700 rounded-lg hover:bg-gray-100 transition-all duration-300 hover:shadow-lg shadow-purple-900/50 whitespace-nowrap"
          >
            <Calendar className="w-5 h-5" />
            <span>Book Demo</span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
