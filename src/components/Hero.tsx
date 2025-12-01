import { ArrowRight, Play, CheckCircle2, Shield } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onDemoClick: () => void;
}

export function Hero({ onDemoClick }: HeroProps) {
  return (
    <section className="relative min-h-screen pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-gradient-to-br from-[#0a0d20] via-[#2d1b69] to-[#0a0d20] animate-gradient">
      
      {/* ============================================
          LAYER 1: MESH GRADIENT BACKGROUND
          Stripe-inspired organic movement with multiple blobs
          ============================================ */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        {/* Blob 1: Deep Purple Base */}
        <div className="mesh-blob bg-purple-600 w-96 h-96 top-20 right-20" />
        
        {/* Blob 2: Cyan Accent (Tech Light) */}
        <div className="mesh-blob bg-cyan-500 w-80 h-80 bottom-32 left-20 animation-delay-2000" />
        
        {/* Blob 3: Electric Purple Highlight */}
        <div className="mesh-blob bg-purple-500 w-[500px] h-[500px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animation-delay-4000" />
        
        {/* Blob 4: Indigo Depth */}
        <div className="mesh-blob bg-indigo-600 w-72 h-72 bottom-20 right-40 animation-delay-6000" />
        
        {/* Noise Texture Overlay - Adds grain for tactile quality */}
        <div className="absolute inset-0 bg-noise z-10" />
        
        {/* Grid Pattern - Structural element */}
        <div className="absolute inset-0 opacity-[0.03] z-0" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }} />
      </div>

      {/* ============================================
          LAYER 2: CONTENT
          ============================================ */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-4xl">
          
          {/* Trust Badge - Glassmorphism with animated pulse */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 0.6, 
              ease: [0.16, 1, 0.3, 1] // Stripe's signature easing
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8"
          >
            {/* Animated Pulse Indicator */}
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            <span className="text-sm text-cyan-100 tracking-wide">
              SOC 2 Type II Certified • Deterministic Control Logic
            </span>
          </motion.div>

          {/* Main Headline - High contrast with gradient text */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 0.8, 
              delay: 0.1, 
              ease: [0.16, 1, 0.3, 1] 
            }}
            className="text-5xl lg:text-7xl tracking-tight text-white mb-6 leading-tight"
          >
            Continuous Audit Intelligence.{' '}
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 via-purple-200 to-purple-300">
              100% Population Coverage.
            </span>
            <span className="block">Zero Sampling Risk.</span>
          </motion.h1>

          {/* Supporting Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 0.8, 
              delay: 0.2, 
              ease: [0.16, 1, 0.3, 1] 
            }}
            className="mb-8"
          >
            <p className="text-lg text-slate-200 leading-relaxed">
              Enterprise audit teams use iRAME to test every transaction, monitor every control, 
              and reproduce every finding—without touching a single spreadsheet.
            </p>
          </motion.div>

          {/* Subheadline - Emphasized key benefit */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 0.8, 
              delay: 0.3, 
              ease: [0.16, 1, 0.3, 1] 
            }}
            className="text-xl lg:text-2xl text-slate-300 mb-10 leading-relaxed max-w-3xl"
          >
            SOC 2 auditors can't afford sampling gaps. Your board won't accept "we tested 25 samples." 
            iRAME delivers <span className="text-white">deterministic control testing</span> across 
            your entire population—<span className="text-cyan-300">auditable, reproducible, defensible.</span>
          </motion.p>

          {/* CTA Buttons - Spring physics for premium feel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 0.8, 
              delay: 0.4, 
              ease: [0.16, 1, 0.3, 1] 
            }}
            className="flex flex-col sm:flex-row gap-4 mb-12"
          >
            {/* Primary CTA - iRAME Purple with Stripe effects */}
            <motion.button
              onClick={onDemoClick}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ 
                type: "spring", 
                stiffness: 400, 
                damping: 17 // Snappy spring
              }}
              className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white rounded-full transition-colors shadow-lg shadow-purple-600/30 btn-stripe glow-stripe flex items-center justify-center gap-2"
            >
              <div className="flex flex-col items-start">
                <span className="text-lg">Book a Strategic Assessment</span>
                <span className="text-xs text-purple-200 opacity-90">(30-Minute Audit Architecture Review)</span>
              </div>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform flex-shrink-0" />
              
              {/* Animated Ring on Hover */}
              <div className="absolute inset-0 rounded-full ring-2 ring-white/0 group-hover:ring-white/20 transition-all duration-300" />
            </motion.button>

            {/* Secondary CTA - Glass effect */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ 
                type: "spring", 
                stiffness: 400, 
                damping: 17 
              }}
              className="group px-8 py-4 glass-card text-white rounded-full flex items-center justify-center gap-2"
            >
              <Play className="w-5 h-5 flex-shrink-0" />
              <div className="flex flex-col items-start">
                <span className="text-lg">See the Evidence Engine</span>
                <span className="text-xs text-slate-300 opacity-90">(2-Minute Product Walkthrough)</span>
              </div>
            </motion.button>
          </motion.div>

          {/* Trust Signals - Subtle, below fold */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ 
              duration: 1, 
              delay: 0.8, 
              ease: [0.16, 1, 0.3, 1] 
            }}
            className="flex flex-wrap items-center gap-6 text-sm"
          >
            {/* Compliance Badges */}
            <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
              <Shield className="w-4 h-4 text-emerald-500" />
              <span className="text-emerald-300">SOC 2 Type II</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
              <Shield className="w-4 h-4 text-emerald-500" />
              <span className="text-emerald-300">ISO 27001</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-lg">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" />
              <span className="text-cyan-300">Full Audit Trail by Design</span>
            </div>
          </motion.div>

        </div>
      </div>

      {/* ============================================
          LAYER 3: BOTTOM WAVE TRANSITION
          Seamless transition to next section
          ============================================ */}
      <div className="absolute bottom-0 left-0 right-0 z-30">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 0L60 10C120 20 240 40 360 46.7C480 53 600 47 720 43.3C840 40 960 40 1080 46.7C1200 53 1320 67 1380 73.3L1440 80V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V0Z" fill="white"/>
        </svg>
      </div>

    </section>
  );
}