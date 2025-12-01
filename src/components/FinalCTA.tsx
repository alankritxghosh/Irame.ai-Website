import { ArrowRight, Download, FileText } from 'lucide-react';
import { AnimatedSection } from './AnimatedSection';
import { motion } from 'motion/react';

interface FinalCTAProps {
  onDemoClick: () => void;
}

export function FinalCTA({ onDemoClick }: FinalCTAProps) {
  return (
    <section className="py-20 lg:py-32 bg-gradient-to-br from-[#1a1447] via-[#2d1b69] to-[#1a1447] relative overflow-hidden animate-gradient">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      {/* Animated Gradient Orbs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-purple-600/30 to-cyan-500/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-cyan-600/20 to-purple-600/30 rounded-full blur-3xl animate-float-delayed" />

      <div className="relative max-w-5xl mx-auto px-6 lg:px-8 text-center">
        {/* Badge */}
        <AnimatedSection>
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-purple-600/10 border border-purple-500/20 rounded-full mb-8 backdrop-blur-sm">
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
            <span className="text-purple-300 text-sm">Join 150+ Enterprise Audit Teams</span>
          </div>
        </AnimatedSection>

        {/* Headline */}
        <AnimatedSection delay={0.1}>
          <h2 className="text-4xl lg:text-6xl text-white mb-6">
            Transform your audit in 30 days
          </h2>
        </AnimatedSection>

        {/* Subheadline */}
        <AnimatedSection delay={0.2}>
          <p className="text-xl lg:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
            Stop drowning in manual processes. Start delivering intelligent audit results.
          </p>
        </AnimatedSection>

        {/* Primary CTA */}
        <AnimatedSection delay={0.3}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <motion.button
              onClick={onDemoClick}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group px-10 py-5 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg hover:from-purple-700 hover:to-purple-800 transition-all duration-300 shadow-2xl shadow-purple-600/40 glow-hover flex items-center justify-center space-x-2 text-lg"
            >
              <span>Book Strategic Demo</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </div>
        </AnimatedSection>

        {/* Trust Signal */}
        <AnimatedSection delay={0.4}>
          <p className="text-gray-400 mb-12">
            30-minute consultation • Implementation roadmap • Real transformation
          </p>
        </AnimatedSection>

        {/* Alternative CTAs */}
        <AnimatedSection delay={0.5}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2 text-gray-300 hover:text-cyan-300 transition-colors"
            >
              <Download className="w-5 h-5" />
              <span>Download Platform Overview</span>
            </motion.button>
            <span className="hidden sm:block text-gray-600">•</span>
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2 text-gray-300 hover:text-cyan-300 transition-colors"
            >
              <FileText className="w-5 h-5" />
              <span>Read Customer Stories</span>
            </motion.button>
            <span className="hidden sm:block text-gray-600">•</span>
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2 text-gray-300 hover:text-cyan-300 transition-colors"
            >
              <span>Contact Sales</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>
        </AnimatedSection>

        {/* Stats Bar */}
        <AnimatedSection delay={0.6} stagger className="mt-16 grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
            className="text-center p-6 rounded-lg bg-white/5 backdrop-blur-sm border border-purple-500/20"
          >
            <div className="text-4xl text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 mb-2">80%</div>
            <p className="text-gray-400">Reduction in manual effort</p>
          </motion.div>
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
            className="text-center p-6 rounded-lg bg-white/5 backdrop-blur-sm border border-purple-500/20"
          >
            <div className="text-4xl text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 mb-2">100%</div>
            <p className="text-gray-400">Population coverage</p>
          </motion.div>
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
            className="text-center p-6 rounded-lg bg-white/5 backdrop-blur-sm border border-purple-500/20"
          >
            <div className="text-4xl text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 mb-2">30 days</div>
            <p className="text-gray-400">Average implementation</p>
          </motion.div>
        </AnimatedSection>
      </div>
    </section>
  );
}