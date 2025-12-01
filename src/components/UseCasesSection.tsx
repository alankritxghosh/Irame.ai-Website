import { Users, Shield, DollarSign, ArrowRight } from 'lucide-react';

export function UseCasesSection() {
  const useCases = [
    {
      icon: Users,
      role: 'Audit Heads',
      tagline: 'Reduce cycle time. Increase coverage.',
      benefits: [
        'Cut audit cycles from weeks to days',
        'Expand coverage to 100% of transactions',
        'Eliminate manual testing bottlenecks',
        'Deliver reproducible audit documentation'
      ],
      gradient: 'from-blue-500 to-blue-600'
    },
    {
      icon: Shield,
      role: 'Compliance Leaders',
      tagline: 'Real-time monitoring. Continuous compliance.',
      benefits: [
        'Continuous compliance monitoring 24/7',
        'Catch issues before they become findings',
        'Automated evidence collection',
        'Risk-based control testing'
      ],
      gradient: 'from-green-500 to-emerald-600'
    },
    {
      icon: DollarSign,
      role: 'CFOs',
      tagline: 'Risk visibility. Resource optimization.',
      benefits: [
        'Real-time visibility into financial controls',
        'Optimize audit team resources',
        'Reduce audit costs by 60-80%',
        'Strategic risk intelligence'
      ],
      gradient: 'from-purple-500 to-purple-600'
    }
  ];

  return (
    <section className="py-20 lg:py-32 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl text-[#0A1628] mb-6">
            Built for how you work
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Tailored solutions for every role in the audit ecosystem
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {useCases.map((useCase, index) => {
            const Icon = useCase.icon;
            return (
              <div
                key={index}
                className="group relative bg-white rounded-2xl border border-gray-200 hover:border-blue-300 transition-all duration-300 hover:shadow-2xl overflow-hidden"
              >
                {/* Gradient Header */}
                <div className={`p-8 bg-gradient-to-br ${useCase.gradient}`}>
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl text-white mb-2">
                    {useCase.role}
                  </h3>
                  <p className="text-white/90 text-lg">
                    {useCase.tagline}
                  </p>
                </div>

                {/* Benefits List */}
                <div className="p-8">
                  <ul className="space-y-4 mb-6">
                    {useCase.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start space-x-3">
                        <svg className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span className="text-gray-700">{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  <button className="group/btn flex items-center space-x-2 text-blue-600 hover:text-blue-700 transition-colors">
                    <span>See {useCase.role} Solution</span>
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>

                {/* Hover Effect Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${useCase.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none`} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
