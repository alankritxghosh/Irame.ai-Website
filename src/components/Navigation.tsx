import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface NavigationProps {
  onDemoClick: () => void;
}

export function Navigation({ onDemoClick }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-lg shadow-lg shadow-purple-100/20' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex-shrink-0"
          >
            <div className="flex items-center">
              <span className={`text-2xl transition-colors ${isScrolled ? 'text-[#1a1447]' : 'text-white'}`}>
                <span className={`border-2 px-1 ${isScrolled ? 'border-[#1a1447]' : 'border-white'}`}>i</span>
                <span className="tracking-tight">RAME</span>
              </span>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="hidden md:flex items-center space-x-8"
          >
            <a href="#platform" className={`transition-colors ${isScrolled ? 'text-slate-700 hover:text-purple-600' : 'text-white/90 hover:text-white'}`}>
              Platform
            </a>
            <a href="#solutions" className={`transition-colors ${isScrolled ? 'text-slate-700 hover:text-purple-600' : 'text-white/90 hover:text-white'}`}>
              Solutions
            </a>
            <a href="#resources" className={`transition-colors ${isScrolled ? 'text-slate-700 hover:text-purple-600' : 'text-white/90 hover:text-white'}`}>
              Resources
            </a>
            <a href="#pricing" className={`transition-colors ${isScrolled ? 'text-slate-700 hover:text-purple-600' : 'text-white/90 hover:text-white'}`}>
              Pricing
            </a>
          </motion.div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="hidden md:block"
          >
            <motion.button
              onClick={onDemoClick}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg hover:from-purple-700 hover:to-purple-800 transition-all duration-300 shadow-lg shadow-purple-600/30 glow-hover"
            >
              Book Strategic Demo
            </motion.button>
          </motion.div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className={`w-6 h-6 ${isScrolled ? 'text-slate-700' : 'text-white'}`} />
            ) : (
              <Menu className={`w-6 h-6 ${isScrolled ? 'text-slate-700' : 'text-white'}`} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden pb-6 space-y-4"
            >
              <a href="#platform" className="block text-slate-700 hover:text-purple-600 transition-colors">
                Platform
              </a>
              <a href="#solutions" className="block text-slate-700 hover:text-purple-600 transition-colors">
                Solutions
              </a>
              <a href="#resources" className="block text-slate-700 hover:text-purple-600 transition-colors">
                Resources
              </a>
              <a href="#pricing" className="block text-slate-700 hover:text-purple-600 transition-colors">
                Pricing
              </a>
              <button
                onClick={onDemoClick}
                className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg hover:from-purple-700 hover:to-purple-800 transition-colors shadow-lg shadow-purple-600/30"
              >
                Book Strategic Demo
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}
