import { X, Check } from 'lucide-react';
import { AnimatedSection } from './AnimatedSection';
import { motion } from 'motion/react';

export function ComparisonTable() {
  const comparisons = [
    {
      category: 'Population Coverage',
      traditional: 'Random Sampling (1-5%)',
      irame: '100% Population Testing',
      description: 'Test every transaction, not just a subset'
    },
    {
      category: 'Test Frequency',
      traditional: 'Point-in-time (Quarterly)',
      irame: 'Continuous Monitoring (Real-time)',
      description: 'Catch issues immediately, not months later'
    },
    {
      category: 'Evidence Trail',
      traditional: 'Scattered Emails/Excel',
      irame: 'Immutable Audit Trail',
      description: 'Every test timestamped and versioned'
    },
    {
      category: 'Control Logic',
      traditional: 'Black Box / Manual',
      irame: 'Glass-Box / Reproducible',
      description: 'Deterministic logic that auditors can verify'
    },
    {
      category: 'Audit Preparation',
      traditional: '6-12 Weeks',
      irame: '1-Click Export',
      description: 'Board-ready reports on demand'
    },
    {
      category: 'Resource Requirements',
      traditional: 'High (Manual Labor)',
      irame: 'Low (Automated)',
      description: '80% reduction in audit team effort'
    }
  ];

  return (
    <section className="py-20 lg:py-32 bg-gradient-to-br from-slate-50 via-white to-purple-50/20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-gradient-to-br from-red-100/20 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-gradient-to-tl from-emerald-100/30 to-transparent rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl text-[#1a1447] mb-6">
            The iRAME Difference
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            See how iRAME transforms traditional audit processes into intelligent automation
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200">
            {/* Table Header */}
            <div className="grid grid-cols-12 gap-6 px-8 py-6 bg-gradient-to-r from-slate-50 to-white border-b border-slate-200">
              <div className="col-span-12 md:col-span-4">
                <h3 className="text-lg text-[#1a1447]">Capability</h3>
              </div>
              <div className="col-span-12 md:col-span-4 flex items-center gap-2">
                <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <X className="w-5 h-5 text-red-600" />
                </div>
                <h3 className="text-lg text-slate-600">Traditional Manual Audit</h3>
              </div>
              <div className="col-span-12 md:col-span-4 flex items-center gap-2">
                <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Check className="w-5 h-5 text-emerald-600" />
                </div>
                <h3 className="text-lg text-[#1a1447]">iRAME Platform</h3>
              </div>
            </div>

            {/* Table Rows */}
            {comparisons.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="grid grid-cols-12 gap-6 px-8 py-6 border-b border-slate-100 hover:bg-purple-50/20 transition-colors"
              >
                {/* Category */}
                <div className="col-span-12 md:col-span-4">
                  <h4 className="text-[#1a1447] mb-2">{item.category}</h4>
                  <p className="text-sm text-slate-500">{item.description}</p>
                </div>

                {/* Traditional - Red X */}
                <div className="col-span-12 md:col-span-4">
                  <div className="flex items-start gap-3">
                    <X className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-600">{item.traditional}</span>
                  </div>
                </div>

                {/* iRAME - Green Check */}
                <div className="col-span-12 md:col-span-4">
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span className="text-[#1a1447]">{item.irame}</span>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Footer CTA */}
            <div className="px-8 py-8 bg-gradient-to-br from-purple-50 to-white text-center">
              <p className="text-lg text-slate-600 mb-2">
                Move beyond manual sampling. Automate your entire control testing framework.
              </p>
              <p className="text-sm text-slate-500">
                Join 150+ enterprises who've eliminated sampling risk
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
