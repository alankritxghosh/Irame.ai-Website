import { Check, X, Sparkles } from 'lucide-react';

export function DifferentiationSection() {
  const comparisons = [
    {
      feature: 'Testing Approach',
      traditional: 'Sample-based, manual selection',
      irame: 'Full-population, AI-powered'
    },
    {
      feature: 'Coverage',
      traditional: '1-5% of transactions tested',
      irame: '100% of transactions tested'
    },
    {
      feature: 'Automation',
      traditional: 'Manual Excel-based processes',
      irame: 'End-to-end automated workflows'
    },
    {
      feature: 'Audit Trail',
      traditional: 'Manual documentation, hard to reproduce',
      irame: 'Automated, fully reproducible logic'
    },
    {
      feature: 'Monitoring',
      traditional: 'Point-in-time snapshots',
      irame: 'Real-time continuous monitoring'
    },
    {
      feature: 'Integration',
      traditional: 'Disconnected systems and tools',
      irame: 'Seamless enterprise integrations'
    }
  ];

  const differentiators = [
    'AI-powered control testing engine with machine learning',
    'Pre-built integrations with 50+ enterprise systems',
    'No-code automation builder for custom audit logic',
    'Real-time compliance dashboards with predictive insights',
    'Collaborative audit workspace for distributed teams',
    'Enterprise-grade security with SOC 2 Type II certification'
  ];

  return (
    <section className="py-20 lg:py-32 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl text-[#0A1628] mb-6">
            Why enterprise audit teams choose iRAME
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Move beyond traditional audit tools to intelligent automation
          </p>
        </div>

        {/* Comparison Table */}
        <div className="mb-16 overflow-hidden rounded-2xl shadow-2xl bg-white">
          <div className="grid grid-cols-3 bg-gradient-to-r from-[#0A1628] to-[#0D1F35] text-white p-6">
            <div className="col-span-1" />
            <div className="text-center">
              <p className="text-gray-400 mb-1">Traditional Tools</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-600 rounded-full">
                <Sparkles className="w-4 h-4" />
                <p>iRAME</p>
              </div>
            </div>
          </div>

          {comparisons.map((comparison, index) => (
            <div
              key={index}
              className={`grid grid-cols-3 p-6 ${
                index % 2 === 0 ? 'bg-gray-50' : 'bg-white'
              }`}
            >
              <div className="flex items-center">
                <p className="text-gray-900">{comparison.feature}</p>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <X className="w-5 h-5 text-red-500 flex-shrink-0" />
                <p className="text-gray-600 text-center text-sm">{comparison.traditional}</p>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                <p className="text-gray-900 text-center">{comparison.irame}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Key Differentiators */}
        <div>
          <h3 className="text-3xl text-[#0A1628] text-center mb-10">
            Key differentiators
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {differentiators.map((diff, index) => (
              <div
                key={index}
                className="flex items-start space-x-3 p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="flex-shrink-0 w-6 h-6 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mt-1">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <p className="text-gray-700">{diff}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
