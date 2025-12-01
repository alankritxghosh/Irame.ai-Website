import { ArrowRight, ExternalLink } from "lucide-react";

const footerLinks = {
  Product: [
    { label: "Platform", href: "#platform" },
    { label: "Solutions", href: "#solutions" },
    { label: "Integrations", href: "#integrations" },
    { label: "Pricing", href: "#pricing" },
  ],
  Company: [
    { label: "About", href: "#about" },
    { label: "Careers", href: "#careers" },
    { label: "Contact", href: "#contact" },
    { label: "Blog", href: "#blog" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#privacy" },
    { label: "Terms of Service", href: "#terms" },
    { label: "Security", href: "#security" },
    { label: "Compliance", href: "#compliance" },
  ],
  Social: [
    { label: "Twitter", href: "#twitter" },
    { label: "LinkedIn", href: "#linkedin" },
    { label: "GitHub", href: "#github" },
  ],
};

export function FooterCTA() {
  return (
    <footer className="bg-brand-deep">
      {/* CTA Section */}
      <div className="py-32 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl text-white font-bold tracking-tight">
            Ready for the non-sampling era?
          </h2>
          <p className="text-slate-400 mt-4 text-lg">
            Join the audit teams at Paytm and Havells.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            {/* Primary Button */}
            <button className="inline-flex items-center justify-center gap-2 bg-white text-brand-deep hover:bg-slate-100 px-8 py-3 rounded-lg font-medium transition-colors shadow-lg">
              Book a Technical Demo
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Secondary Button */}
            <button className="inline-flex items-center justify-center gap-2 text-slate-300 border border-white/20 hover:bg-white/10 px-8 py-3 rounded-lg font-medium transition-colors">
              Read the Docs
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Footer Links */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
                  {category}
                </h3>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-slate-400 hover:text-white transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Copyright */}
          <div className="pt-8 border-t border-white/10">
            <p className="text-sm text-slate-400 text-center">
              © 2025 Irame Technologies Inc. Precision First.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

