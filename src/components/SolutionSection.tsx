import { Target, RefreshCw, Activity } from 'lucide-react';
import { AnimatedSection, AnimatedItem } from './AnimatedSection';
import { motion } from 'motion/react';
import { DashboardMockup } from './DashboardMockup';

export function SolutionSection() {
  const pillars = [
    {
      icon: Target,
      title: 'Full-Population Testing',
      description: 'Test 100% of transactions, not samples. Eliminate sampling risk and gain complete coverage.',
      gradient: 'from-purple-500 to-purple-600'
    },
    {
      icon: RefreshCw,
      title: 'Reproducible Logic',
      description: 'Automated audit trails with full traceability. Every test documented, every decision explained.',
      gradient: 'from-indigo-600 to-purple-600'
    },
    {
      icon: Activity,
      title: 'Real-Time Intelligence',
      description: 'Continuous monitoring, not point-in-time snapshots. Catch issues before audits, not during.',
      gradient: 'from-cyan-500 to-purple-500'
    }
  ];

  return (
    <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-purple-50 to-transparent rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl text-[#1a1447] mb-6">
            Intelligent automation. Complete control.
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            iRAME is the AI-powered audit platform that transforms how enterprises test controls,
            ensure compliance, and deliver audit intelligence
          </p>
        </AnimatedSection>

        <AnimatedSection stagger className="grid lg:grid-cols-3 gap-8 mb-16">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <AnimatedItem key={index}>
                <motion.div
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ duration: 0.4, ease: [0.25, 0.4, 0.25, 1] }}
                  className="group relative p-8 bg-gradient-to-br from-gray-50 to-white rounded-2xl border border-slate-200 hover:border-purple-300 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-100/40 h-full"
                >
                  <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${pillar.gradient} rounded-xl mb-6 shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl text-[#1a1447] mb-4 group-hover:text-purple-700 transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>

                  {/* Hover Effect */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${pillar.gradient} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`} />
                </motion.div>
              </AnimatedItem>
            );
          })}
        </AnimatedSection>

        {/* Platform Preview - HIGH-FIDELITY DASHBOARD */}
        <AnimatedSection delay={0.3}>
          <DashboardMockup />
        </AnimatedSection>
      </div>
    </section>
  );
}