import { AlertCircle, Clock, FileSpreadsheet, AlertTriangle, Users } from 'lucide-react';
import { AnimatedSection, AnimatedItem } from './AnimatedSection';
import { motion } from 'motion/react';

export function ProblemSection() {
  const problems = [
    {
      icon: Clock,
      title: 'Manual testing consuming 60% of audit cycles',
      description: 'Your team spends weeks on repetitive control testing instead of strategic analysis'
    },
    {
      icon: AlertCircle,
      title: 'Sample-based approaches leaving 99% untested',
      description: 'Statistical sampling means critical issues hide in the untested population'
    },
    {
      icon: FileSpreadsheet,
      title: 'Excel hell and version control nightmares',
      description: 'Spreadsheets scattered across drives with no single source of truth'
    },
    {
      icon: AlertTriangle,
      title: 'Audit trails that disappear when you need them',
      description: 'Unable to reproduce testing logic or explain methodology months later'
    },
    {
      icon: Users,
      title: 'Teams drowning in documentation requests',
      description: 'Audit requests create bottlenecks while business stakeholders wait'
    }
  ];

  return (
    <section className="py-20 lg:py-32 bg-gradient-to-b from-white via-purple-50/30 to-white relative overflow-hidden">
      {/* Subtle background gradient orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-purple-100/40 to-cyan-100/30 rounded-full blur-3xl opacity-50" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl text-[#1a1447] mb-6">
            The audit reality you know too well
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Enterprise audit teams face mounting pressure with outdated tools and manual processes
          </p>
        </AnimatedSection>

        <AnimatedSection stagger className="space-y-4 mb-12 max-w-5xl mx-auto">
          {problems.map((problem, index) => {
            const Icon = problem.icon;
            return (
              <AnimatedItem key={index}>
                <motion.div
                  whileHover={{ scale: 1.01, x: 4 }}
                  transition={{ duration: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
                  className="group relative bg-white border-l-4 border-slate-200 hover:border-purple-600 transition-all duration-300 shadow-sm hover:shadow-lg hover:shadow-purple-100/50 rounded-r-lg"
                >
                  <div className="flex items-start gap-6 p-6">
                    <div className="flex-shrink-0 mt-1">
                      <div className="relative">
                        <div className="absolute inset-0 bg-purple-600/10 rounded-full blur-md group-hover:bg-purple-600/20 transition-all" />
                        <div className="relative w-14 h-14 bg-gradient-to-br from-purple-50 to-cyan-50 rounded-full flex items-center justify-center border border-purple-100 group-hover:border-purple-300 transition-all">
                          <Icon className="w-6 h-6 text-slate-600 group-hover:text-purple-600 transition-colors" strokeWidth={1.5} />
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg text-[#1a1447] mb-2 group-hover:text-purple-700 transition-colors">
                        {problem.title}
                      </h3>
                      <p className="text-slate-600 leading-relaxed">
                        {problem.description}
                      </p>
                    </div>

                    <div className="hidden md:flex items-center justify-center flex-shrink-0 w-12 h-12 rounded-full bg-slate-50 group-hover:bg-purple-50 transition-colors">
                      <span className="text-2xl text-slate-300 group-hover:text-purple-400 transition-colors">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatedItem>
            );
          })}
        </AnimatedSection>

        <AnimatedSection delay={0.3} className="text-center">
          <p className="text-2xl text-[#1a1447] max-w-2xl mx-auto">
            This isn't just inefficient.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-700">
              It's unsustainable.
            </span>
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}
