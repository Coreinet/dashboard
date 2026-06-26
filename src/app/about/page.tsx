'use client';

import { useTheme } from '@/components/ThemeProvider/ThemeProvider';
import PlasmaWrapper from '@/components/Plasma/PlasmaWrapper';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';

export default function AboutPage() {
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
        <div className="max-w-4xl mx-auto px-4 sm:px-6 w-full">
          <div className="text-center mb-10 sm:mb-16">
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4 sm:mb-6" style={{ color: theme === 'dark' ? 'white' : 'black' }}>
              About Us
            </h1>
            <p className="text-base sm:text-lg max-w-2xl mx-auto px-2" style={{ color: theme === 'dark' ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.6)' }}>
              We are on a mission to redefine workplace safety through advanced data analytics and proactive monitoring.
            </p>
          </div>
          
          <div 
            className="p-6 sm:p-8 md:p-12 rounded-[24px] sm:rounded-[32px] backdrop-blur-xl transition-colors duration-300 space-y-6 sm:space-y-8"
            style={{
              backgroundColor: theme === 'dark' ? 'rgba(15,15,17,0.7)' : 'rgba(255,255,255,0.7)',
              border: theme === 'dark' ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)',
              boxShadow: theme === 'dark' ? '0 20px 40px rgba(0,0,0,0.5)' : '0 20px 40px rgba(0,0,0,0.05)',
            }}
          >
            <div>
              <h2 className="text-2xl font-bold mb-4" style={{ color: theme === 'dark' ? 'white' : 'black' }}>Our Vision</h2>
              <p className="text-base leading-relaxed" style={{ color: theme === 'dark' ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.7)' }}>
                Safe was founded on a simple principle: every employee deserves to return home safely at the end of the day. 
                In a world where industrial complexity is constantly increasing, we believe that relying on reactive measures is no longer sufficient. 
                Our vision is to build a proactive safety culture powered by real-time intelligence, ensuring that risks are mitigated before they escalate into incidents.
              </p>
            </div>

            <div className="h-px w-full" style={{ backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)' }}></div>

            <div>
              <h2 className="text-2xl font-bold mb-4" style={{ color: theme === 'dark' ? 'white' : 'black' }}>Our Journey</h2>
              <p className="text-base leading-relaxed" style={{ color: theme === 'dark' ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.7)' }}>
                Starting as a small team of safety engineers and data scientists in 2020, we noticed a significant gap in the market. 
                Traditional safety management systems were clunky, siloed, and inherently backward-looking. We set out to create a unified platform 
                that combines IoT sensor data, worker reports, and predictive AI into a single, intuitive dashboard. Today, Safe is trusted by hundreds 
                of enterprise teams worldwide to manage their daily operations securely.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 pt-4 sm:pt-6">
              {[
                { number: '100+', label: 'Enterprise Clients' },
                { number: '5M+', label: 'Safe Hours Logged' },
                { number: '99.9%', label: 'Uptime' },
                { number: '24/7', label: 'Support Available' },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl font-black mb-1" style={{ color: theme === 'dark' ? 'white' : 'black' }}>{stat.number}</div>
                  <div className="text-sm font-semibold uppercase tracking-wider" style={{ color: theme === 'dark' ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.5)' }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
