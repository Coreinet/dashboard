'use client';

import { useTheme } from '@/components/ThemeProvider/ThemeProvider';
import PlasmaWrapper from '@/components/Plasma/PlasmaWrapper';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';

export default function FAQPage() {
  const { theme } = useTheme();

  return (
    <main
      className="relative min-h-screen overflow-x-hidden transition-colors duration-500 flex flex-col"
      style={{ backgroundColor: theme === 'dark' ? '#000000' : '#ffffff' }}
    >
      <div className="fixed inset-0 z-0">
        <PlasmaWrapper fullscreen />
      </div>

      <Navbar />

      <div className="relative z-10 flex flex-col flex-1 pt-28 sm:pt-32 pb-16 sm:pb-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 w-full">
          <div className="text-center mb-10 sm:mb-16">
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4 sm:mb-6" style={{ color: theme === 'dark' ? 'white' : 'black' }}>
              Frequently Asked Questions
            </h1>
            <p className="text-base sm:text-lg px-2" style={{ color: theme === 'dark' ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.6)' }}>
              Got questions? We've got answers.
            </p>
          </div>
          
          <div className="grid gap-4">
            {[
              { q: "How does the Incident Rate tracking work?", a: "Our system automatically aggregates reports submitted via the dashboard and calculates the rate against total logged operational hours." },
              { q: "Can I customize the dashboard layout?", a: "Yes, you can use the Customizer menu to switch between vertical, horizontal, and semi-box layouts, as well as change colors and backgrounds." },
              { q: "Is the plasma background performance heavy?", a: "We have optimized the WebGL shaders and removed heavy backdrop-filters from the UI to ensure maximum 60fps performance on all devices." },
              { q: "How do I add team members?", a: "Navigate to the Active Team section and click 'Add Team Member' to send an invite link to your colleagues." },
            ].map((faq, i) => (
              <div 
                key={i}
                className="p-6 rounded-2xl backdrop-blur-md transition-colors duration-300"
                style={{
                  backgroundColor: theme === 'dark' ? 'rgba(15,15,17,0.5)' : 'rgba(255,255,255,0.5)',
                  border: theme === 'dark' ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)',
                }}
              >
                <h3 className="text-lg font-bold mb-2" style={{ color: theme === 'dark' ? 'white' : 'black' }}>{faq.q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: theme === 'dark' ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.6)' }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
