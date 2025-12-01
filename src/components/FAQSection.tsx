import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'How does iRAME integrate with our existing systems?',
      answer: 'iRAME offers pre-built connectors for 50+ enterprise systems including major ERPs (SAP, Oracle, NetSuite), CRMs (Salesforce), databases, and cloud applications. Our integration typically takes 2-4 weeks and requires no changes to your existing systems. We use read-only API connections to ensure data security.'
    },
    {
      question: 'Is our data secure and compliant?',
      answer: 'Absolutely. iRAME is SOC 2 Type II certified, ISO 27001 compliant, and meets GDPR and CCPA requirements. All data is encrypted in transit and at rest using bank-grade AES-256 encryption. We maintain strict access controls and conduct regular security audits. Your data never leaves your secure environment without explicit authorization.'
    },
    {
      question: 'How long does implementation take?',
      answer: 'Most enterprises are fully operational within 30 days. The process includes: Week 1-2: System integration and data mapping. Week 3: Control logic configuration and testing. Week 4: Team training and go-live. We provide dedicated implementation support throughout.'
    },
    {
      question: 'Can we customize audit logic?',
      answer: 'Yes. iRAME includes a no-code automation builder that lets you create custom audit logic without programming. You can also leverage our pre-built control templates covering 200+ common audit scenarios. Our team can assist with complex customization needs during implementation.'
    },
    {
      question: "What's included in the demo?",
      answer: "Your 30-minute strategic demo includes: (1) Discovery of your specific audit challenges, (2) Live platform demonstration tailored to your use case, (3) ROI analysis based on your situation, (4) Q&A with our audit automation specialists, and (5) Clear next steps. We'll send a recording and custom proposal within 24 hours."
    },
    {
      question: 'How is iRAME different from other audit tools?',
      answer: 'Unlike traditional audit software that focuses on documentation, iRAME automates the actual testing. We use AI to test 100% of transactions (not samples), provide real-time monitoring (not point-in-time), and ensure reproducible logic (not manual processes). Think of it as the difference between a word processor and an intelligent automation platform.'
    },
    {
      question: 'What kind of support do you provide?',
      answer: 'Enterprise customers receive: dedicated customer success manager, 24/7 technical support, quarterly business reviews, ongoing training and certification, access to our audit intelligence hub, and priority feature requests. We view ourselves as long-term partners in your audit transformation.'
    },
    {
      question: 'Can we start with a pilot program?',
      answer: 'Yes. Many customers start with a single audit process or business unit to prove value before expanding. We recommend a 90-day pilot that includes full implementation, training, and support. This lets you measure real ROI before committing to enterprise-wide deployment.'
    }
  ];

  return (
    <section className="py-20 lg:py-32 bg-white">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl text-[#0A1628] mb-6">
            Frequently asked questions
          </h2>
          <p className="text-xl text-gray-600">
            Everything you need to know about iRAME
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden hover:border-blue-300 transition-colors"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="text-lg text-[#0A1628] pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-6 h-6 text-gray-600 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center p-8 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-200">
          <p className="text-lg text-gray-700 mb-4">
            Still have questions?
          </p>
          <p className="text-gray-600 mb-6">
            Our team is here to help you understand how iRAME can transform your audit process
          </p>
          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            Contact Sales Team
          </button>
        </div>
      </div>
    </section>
  );
}
