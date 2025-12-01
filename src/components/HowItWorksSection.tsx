import { Link, Zap, BarChart3, ArrowRight } from 'lucide-react';

interface HowItWorksSectionProps {
  onDemoClick: () => void;
}

export function HowItWorksSection({ onDemoClick }: HowItWorksSectionProps) {
  const steps = [
    {
      number: '01',
      icon: Link,
      title: 'Connect',
      description: 'Seamlessly integrate with your enterprise systems',
      details: 'ERP, CRM, databases, and cloud applications—all connected in minutes',
      color: 'from-blue-500 to-blue-600'
    },
    {
      number: '02',
      icon: Zap,
      title: 'Automate',
      description: 'AI-powered testing across 100% of your data',
      details: 'Intelligent algorithms test every transaction with reproducible logic',
      color: 'from-indigo-500 to-indigo-600'
    },
    {
      number: '03',
      icon: BarChart3,
      title: 'Deliver',
      description: 'Real-time dashboards and audit-ready evidence',
      details: 'Instant reports, complete documentation, and continuous monitoring',
      color: 'from-purple-500 to-purple-600'
    }
  ];

  return (
    <section className="py-20 lg:py-32 bg-gradient-to-br from-[#0A1628] to-[#0D1F35] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl text-white mb-6">
            From chaos to clarity in three steps
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Transform your audit process without disrupting your workflow
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative">
                {/* Connection Line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-16 left-[calc(100%+1rem)] w-8 h-0.5 bg-gradient-to-r from-blue-500/50 to-transparent" />
                )}

                <div className="relative p-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300 hover:bg-white/10">
                  {/* Step Number */}
                  <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-white">{step.number}</span>
                  </div>

                  {/* Icon */}
                  <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${step.color} rounded-xl mb-6 shadow-lg`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-lg text-gray-300 mb-3">
                    {step.description}
                  </p>
                  <p className="text-gray-400">
                    {step.details}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center">
          <button
            onClick={onDemoClick}
            className="group inline-flex items-center space-x-2 px-8 py-4 bg-white text-[#0A1628] rounded-lg hover:bg-gray-100 transition-all duration-300 hover:shadow-2xl"
          >
            <span className="text-lg">See Platform in Action</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
