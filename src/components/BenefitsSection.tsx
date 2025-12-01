import { Zap, Target, Activity, FileCheck, BarChart2, Shield } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { AnimatedSection, AnimatedItem } from './AnimatedSection';
import { motion } from 'motion/react';

export function BenefitsSection() {
  const benefits = [
    {
      icon: Zap,
      title: 'Eliminate Manual Testing',
      stat: '80%',
      description: 'reduction in manual audit effort',
      color: 'from-amber-500 to-orange-500'
    },
    {
      icon: Target,
      title: '100% Population Coverage',
      stat: '100%',
      description: 'of transactions tested, not samples',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Activity,
      title: 'Real-Time Monitoring',
      stat: '24/7',
      description: 'continuous compliance tracking',
      color: 'from-emerald-500 to-green-600'
    },
    {
      icon: FileCheck,
      title: 'Reproducible Logic',
      stat: '100%',
      description: 'automated documentation and traceability',
      color: 'from-indigo-500 to-purple-500'
    },
    {
      icon: BarChart2,
      title: 'Audit-Ready Evidence',
      stat: 'Instant',
      description: 'compliance reports generated on demand',
      color: 'from-pink-500 to-rose-500'
    },
    {
      icon: Shield,
      title: 'Enterprise-Grade Security',
      stat: 'SOC 2',
      description: 'Type II, ISO 27001, GDPR compliant',
      color: 'from-cyan-500 to-purple-500'
    }
  ];

  return (
    <section className="py-20 lg:py-32 bg-gradient-to-b from-white via-purple-50/20 to-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/3 left-0 w-[600px] h-[600px] bg-gradient-to-br from-cyan-100/30 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-purple-100/40 to-transparent rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl text-[#1a1447] mb-6">
            Measurable transformation
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Real results from enterprise audit teams using iRAME
          </p>
        </AnimatedSection>

        <AnimatedSection stagger className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <AnimatedItem key={index}>
                <BenefitCard benefit={benefit} Icon={Icon} index={index} />
              </AnimatedItem>
            );
          })}
        </AnimatedSection>
      </div>
    </section>
  );
}

function BenefitCard({ benefit, Icon, index }: any) {
  const [isVisible, setIsVisible] = useState(false);
  const [count, setCount] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible && benefit.stat.includes('%')) {
      const target = parseInt(benefit.stat);
      const duration = 2000;
      const steps = 60;
      const increment = target / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [isVisible, benefit.stat]);

  return (
    <motion.div
      ref={cardRef}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
      className="group p-8 bg-gradient-to-br from-white to-gray-50/50 rounded-2xl border border-slate-200 hover:border-purple-300 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-100/50 relative overflow-hidden"
    >
      {/* Hover gradient overlay */}
      <div className={`absolute inset-0 bg-gradient-to-br ${benefit.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
      
      <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${benefit.color} rounded-xl mb-6 shadow-lg group-hover:scale-110 group-hover:shadow-xl transition-all duration-300 relative z-10`}>
        <Icon className="w-8 h-8 text-white" />
      </div>

      <div className={`text-4xl mb-2 bg-gradient-to-r ${benefit.color} bg-clip-text text-transparent relative z-10`}>
        {benefit.stat.includes('%') ? `${count}%` : benefit.stat}
      </div>

      <h3 className="text-xl text-[#1a1447] mb-2 group-hover:text-purple-700 transition-colors relative z-10">
        {benefit.title}
      </h3>

      <p className="text-slate-600 relative z-10">
        {benefit.description}
      </p>
    </motion.div>
  );
}
