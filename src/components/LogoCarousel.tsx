import { AnimatedSection } from './AnimatedSection';

export function LogoCarousel() {
  // Real client logos from iRAME's actual website
  const logos = [
    { 
      name: 'Paytm',
      color: '#00BAF2',
      isPaytm: true
    },
    { 
      name: 'PwC',
      color: '#D04A02',
      isPwC: true
    },
    { 
      name: 'EMAAR',
      color: '#000000',
      isEmaar: true
    },
    { 
      name: 'Havells',
      color: '#E31E24',
      isHavells: true
    }
  ];

  // Duplicate logos multiple times for seamless infinite scroll
  const duplicatedLogos = [...logos, ...logos, ...logos, ...logos];

  return (
    <section className="py-16 bg-gradient-to-b from-white to-purple-50/20 border-b border-purple-100/30 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-50/40 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <AnimatedSection>
          <h2 className="text-center text-[#1a1447] text-2xl mb-12">
            Trusted by Leading Organizations
          </h2>
        </AnimatedSection>

        {/* Logo Carousel Container */}
        <div className="relative overflow-hidden">
          {/* Fade Edges with purple tint */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white via-purple-50/50 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white via-purple-50/50 to-transparent z-10 pointer-events-none" />

          {/* Scrolling Logos */}
          <div className="flex group">
            <div className="flex animate-scroll items-center">
              {duplicatedLogos.map((logo, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 mx-12 flex items-center justify-center h-20"
                >
                  <div className="flex items-center justify-center opacity-60 hover:opacity-100 transition-all duration-300 hover:scale-110 filter grayscale hover:grayscale-0">
                    {logo.isPaytm && (
                      <svg width="140" height="40" viewBox="0 0 140 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <text x="0" y="30" fontSize="32" fill={logo.color} fontWeight="700" fontFamily="system-ui, -apple-system, sans-serif">
                          Pay<tspan fill="#002E6E">tm</tspan>
                        </text>
                      </svg>
                    )}
                    
                    {logo.isPwC && (
                      <svg width="100" height="50" viewBox="0 0 100 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <text x="0" y="35" fontSize="36" fill={logo.color} fontWeight="300" fontFamily="serif">
                          PwC
                        </text>
                      </svg>
                    )}
                    
                    {logo.isEmaar && (
                      <svg width="140" height="40" viewBox="0 0 140 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <text x="0" y="28" fontSize="28" fill={logo.color} fontWeight="400" fontFamily="serif" letterSpacing="4">
                          EMAAR
                        </text>
                      </svg>
                    )}
                    
                    {logo.isHavells && (
                      <svg width="140" height="45" viewBox="0 0 140 45" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="15" cy="22" r="12" fill={logo.color} />
                        <path d="M12 18 L15 22 L18 18" stroke="white" strokeWidth="2" fill="none" />
                        <path d="M12 26 L15 22 L18 26" stroke="white" strokeWidth="2" fill="none" />
                        <text x="32" y="30" fontSize="24" fill={logo.color} fontWeight="600" fontFamily="system-ui, -apple-system, sans-serif">
                          HAVELLS
                        </text>
                      </svg>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}