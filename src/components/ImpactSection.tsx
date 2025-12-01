import { TrendingDown, Clock, Eye, RotateCcw } from 'lucide-react';
import { AnimatedSection, AnimatedItem } from './AnimatedSection';
import { motion } from 'motion/react';
import { useEffect, useState, useRef } from 'react';

function AnimatedStat({ end, duration = 2000, suffix = '' }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number | null = null;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      setCount(Math.floor(progress * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [isVisible, end, duration]);

  return <div ref={ref}>{count}{suffix}</div>;
}

export function ImpactSection() {
  const stats = [
    {
      icon: TrendingDown,
      stat: '68',
      suffix: '%',
      label: 'of audit time spent on manual control testing',
      gradient: 'from-rose-500 to-pink-600'
    },
    {
      icon: Clock,
      stat: null,
      displayStat: '3-5 weeks',
      label: 'average time for population sampling',
      gradient: 'from-amber-500 to-orange-600'
    },
    {
      icon: Eye,
      stat: null,
      displayStat: 'Zero',
      label: 'visibility into real-time compliance gaps',
      gradient: 'from-yellow-500 to-amber-600'
    },
    {
      icon: RotateCcw,
      stat: null,
      displayStat: 'Impossible',
      label: 'to reproduce logic across audits',
      gradient: 'from-rose-600 to-red-700'
    }
  ];

  return (
    <section className="py-20 lg:py-32 bg-gradient-to-br from-slate-50 via-purple-50/20 to-slate-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-purple-100/40 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-cyan-100/30 to-transparent rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl text-[#1a1447] mb-6">
            The hidden cost of manual audits
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Every manual audit represents lost opportunity, hidden risk, and team burnout
          </p>
        </AnimatedSection>

        <AnimatedSection stagger className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((item, index) => {
            const Icon = item.icon;
            return (
              <AnimatedItem key={index}>
                <motion.div
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ duration: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
                  className="text-center p-8 bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow relative overflow-hidden group"
                >
                  {/* Gradient overlay on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                  
                  <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${item.gradient} rounded-full mb-4 shadow-lg`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div className={`text-4xl bg-gradient-to-r ${item.gradient} bg-clip-text text-transparent mb-2`}>
                    {item.stat !== null ? (
                      <AnimatedStat end={item.stat} suffix={item.suffix} />
                    ) : (
                      item.displayStat
                    )}
                  </div>
                  <p className="text-slate-600">
                    {item.label}
                  </p>
                </motion.div>
              </AnimatedItem>
            );
          })}
        </AnimatedSection>

        <AnimatedSection delay={0.4} className="max-w-3xl mx-auto text-center">
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
            className="p-8 bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 rounded-2xl shadow-2xl relative overflow-hidden"
          >
            {/* Animated gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600/50 via-transparent to-cyan-500/30 animate-gradient opacity-50" />
            
            <p className="text-2xl text-white leading-relaxed relative z-10">
              Your team is brilliant.{' '}
              <span className="border-b-2 border-cyan-300">
                But brilliance shouldn't mean burnout.
              </span>
            </p>
          </motion.div>
        </AnimatedSection>
      </div>
    </section>
  );
}
