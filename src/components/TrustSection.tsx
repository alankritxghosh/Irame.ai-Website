import { Star, Award, Shield, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

export function TrustSection() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      quote: "iRAME allowed us to move from quarterly sampling to real-time continuous monitoring. Our external auditors relied on the data immediately—no questions asked.",
      author: "Priya Sharma",
      role: "VP of Internal Audit",
      company: "Global Fintech"
    },
    {
      quote: "We replaced 200+ hours of manual sample testing with deterministic control logic. Full population coverage across SAP and NetSuite—auditable down to the transaction ID.",
      author: "David Chen",
      role: "Chief Audit Executive",
      company: "Manufacturing Conglomerate"
    },
    {
      quote: "The reproducible audit trail is what sold our CFO. Every control test is timestamped, versioned, and immutable. SOC 2 compliance became a checkbox, not a scramble.",
      author: "Jennifer Rodriguez",
      role: "VP of Compliance",
      company: "Healthcare Technology"
    },
    {
      quote: "We went from testing 1,200 samples to 100% of our 50,000+ monthly transactions. The risk committee finally trusts the numbers.",
      author: "Michael Thompson",
      role: "Chief Financial Officer",
      company: "Enterprise Retail"
    }
  ];

  const clientLogos = [
    'Enterprise Co',
    'Global Finance',
    'Tech Solutions',
    'Healthcare Inc',
    'Manufacturing Ltd',
    'Retail Group',
    'Financial Services',
    'Technology Partners'
  ];

  const complianceBadges = [
    { name: 'SOC 2 Type II', icon: Shield },
    { name: 'ISO 27001', icon: Award },
    { name: 'GDPR', icon: Shield },
    { name: 'CCPA', icon: Shield }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl text-[#0A1628] mb-6">
            Trusted by audit leaders at enterprise organizations
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join 150+ enterprise audit teams transforming compliance
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="relative bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-12 shadow-2xl">
            <div className="absolute top-8 left-8 text-blue-300 opacity-50">
              <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 32 32">
                <path d="M10 8c-3.3 0-6 2.7-6 6v10h10V14H8c0-1.1.9-2 2-2h2V8h-2zm14 0c-3.3 0-6 2.7-6 6v10h10V14h-6c0-1.1.9-2 2-2h2V8h-2z" />
              </svg>
            </div>

            <div className="relative z-10 mb-8">
              <div className="flex justify-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-2xl text-white leading-relaxed mb-8">
                "{testimonials[currentTestimonial].quote}"
              </p>
              <div className="text-center">
                <p className="text-white mb-1">
                  {testimonials[currentTestimonial].author}
                </p>
                <p className="text-blue-200">
                  {testimonials[currentTestimonial].role}
                </p>
                <p className="text-blue-300 text-sm">
                  {testimonials[currentTestimonial].company}
                </p>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-center space-x-4">
              <button
                onClick={prevTestimonial}
                className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-6 h-6 text-white" />
              </button>
              <button
                onClick={nextTestimonial}
                className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-6 h-6 text-white" />
              </button>
            </div>

            {/* Dots Indicator */}
            <div className="flex justify-center space-x-2 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentTestimonial ? 'bg-white w-8' : 'bg-white/40'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Client Logos */}
        <div className="mb-16">
          <p className="text-center text-gray-600 mb-8">Trusted by leading enterprises</p>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-8 items-center">
            {clientLogos.map((logo, index) => (
              <div
                key={index}
                className="flex items-center justify-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <span className="text-gray-400 text-sm text-center">{logo}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Compliance Badges */}
        <div>
          <p className="text-center text-gray-600 mb-8">Enterprise-grade security and compliance</p>
          <div className="flex flex-wrap justify-center gap-6">
            {complianceBadges.map((badge, index) => {
              const Icon = badge.icon;
              return (
                <div
                  key={index}
                  className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-lg"
                >
                  <Icon className="w-5 h-5 text-green-600" />
                  <span className="text-green-900">{badge.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}