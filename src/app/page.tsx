'use client';

import { useRef } from 'react';
import PlasmaWrapper from '@/components/Plasma/PlasmaWrapper';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import { useTheme } from '@/components/ThemeProvider/ThemeProvider';
import VariableProximity from '@/components/VariableProximity/VariableProximity';

export default function Home() {
  const { theme } = useTheme();
  const containerRef = useRef<HTMLElement | null>(null);

  return (
    <main
      className="relative min-h-screen overflow-x-hidden transition-colors duration-500"
      style={{ backgroundColor: theme === 'dark' ? '#000000' : '#ffffff' }}
    >
      {/* Plasma background - fixed full screen */}
      <div className="fixed inset-0 z-0">
        <PlasmaWrapper fullscreen />
      </div>

      {/* Navbar */}
      <Navbar />

      <div className="relative z-10 flex flex-col">
        {/* Hero content */}
        <section
          ref={containerRef}
          className="flex flex-col items-center justify-center min-h-screen px-4 sm:px-6 text-center pt-20 sm:pt-24"
        >
          {/* Badge */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-6 sm:mb-8">
            <span
              className="text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider transition-colors duration-300"
              style={{
                backgroundColor: theme === 'dark' ? 'white' : '#1a1a1a',
                color: theme === 'dark' ? 'black' : 'white',
              }}
            >
              NEW
            </span>
            <span
              className="text-xs sm:text-sm font-medium transition-colors duration-300 text-center"
              style={{ color: theme === 'dark' ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.6)' }}
            >
              The Ultimate Safety Management Dashboard
            </span>
          </div>

          {/* Headline with VariableProximity */}
          <h1
            className="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight max-w-4xl mb-6 transition-colors duration-300 select-none"
            style={{ color: theme === 'dark' ? 'white' : '#0a0a0a' }}
          >
            <VariableProximity
              label="Next-generation safety and risk analytics"
              fromFontVariationSettings="'wght' 400, 'opsz' 9"
              toFontVariationSettings="'wght' 900, 'opsz' 40"
              containerRef={containerRef}
              radius={150}
              falloff="gaussian"
              style={{ lineHeight: 1.15 }}
            />
          </h1>
          <p className="max-w-2xl text-base sm:text-lg mb-8 sm:mb-10 px-2" style={{ color: theme === 'dark' ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.6)' }}>
            Empower your team with real-time insights, incident tracking, and compliance management—all within a beautifully crafted workspace.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-4 mt-2 sm:mt-4 w-full max-w-xs sm:max-w-none">
            <a
              href="/dashboard"
              id="cta-get-started"
              className="w-full sm:w-auto font-semibold px-7 py-3 rounded-full active:scale-95 transition-all duration-200 text-sm shadow-lg shadow-black/10 text-center"
              style={{
                backgroundColor: theme === 'dark' ? 'white' : '#0a0a0a',
                color: theme === 'dark' ? 'black' : 'white',
              }}
            >
              Go to Dashboard
            </a>
            <a
              href="#privacy"
              id="cta-learn-more"
              className="w-full sm:w-auto font-semibold px-7 py-3 rounded-full active:scale-95 transition-all duration-200 text-sm backdrop-blur-sm text-center"
              style={{
                backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)',
                border: theme === 'dark' ? '1px solid rgba(255,255,255,0.2)' : '1px solid rgba(0,0,0,0.15)',
                color: theme === 'dark' ? 'white' : '#0a0a0a',
              }}
            >
              Learn more
            </a>
          </div>
        </section>

        {/* --- Content Sections --- */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-16 sm:pb-24 w-full">

          {/* Trusted By */}
          <section className="text-center pt-8">
            <p className="text-sm font-bold uppercase tracking-widest mb-8" style={{ color: theme === 'dark' ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)' }}>
              Trusted by innovative teams worldwide
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
              <div className="text-xl font-black">Acme Corp</div>
              <div className="text-xl font-black">GlobalTech</div>
              <div className="text-xl font-black">Nexus Industries</div>
              <div className="text-xl font-black">Apex Systems</div>
              <div className="text-xl font-black">Quantum</div>
            </div>
          </section>

          {/* Features Highlights */}
          <section className="pt-16 sm:pt-24">
            <div className="text-center mb-10 sm:mb-16">
              <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-4 sm:mb-6" style={{ color: theme === 'dark' ? 'white' : 'black' }}>
                Everything you need to manage risk
              </h2>
              <p className="text-base sm:text-lg max-w-2xl mx-auto px-2" style={{ color: theme === 'dark' ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.6)' }}>
                Safe provides a complete suite of tools to track incidents, monitor compliance, and protect your workforce in real-time.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: 'Real-time Analytics', desc: 'Monitor incident rates and safety scores across all your facilities with live data.', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
                { title: 'Automated Compliance', desc: 'Stay ahead of regulations with automated audit scheduling and compliance tracking.', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
                { title: 'Incident Heatmaps', desc: 'Visually identify high-risk zones and temporal patterns in your operations.', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z' },
              ].map((feat, i) => (
                <div 
                  key={i}
                  className="p-8 rounded-[24px] backdrop-blur-xl transition-colors duration-300"
                  style={{
                    backgroundColor: theme === 'dark' ? 'rgba(15,15,17,0.5)' : 'rgba(255,255,255,0.6)',
                    border: theme === 'dark' ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0,0,0,0.08)',
                    boxShadow: theme === 'dark' ? '0 10px 30px rgba(0,0,0,0.3)' : '0 10px 30px rgba(0,0,0,0.03)',
                  }}
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6" style={{ backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)' }}>
                    <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke={theme === 'dark' ? 'white' : 'black'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d={feat.icon} />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold mb-3" style={{ color: theme === 'dark' ? 'white' : 'black' }}>{feat.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: theme === 'dark' ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.6)' }}>
                    {feat.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* FAQ */}
          <section className="pt-16 sm:pt-24">
            <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-center" style={{ color: theme === 'dark' ? 'white' : 'black' }}>Frequently Asked Questions</h2>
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
                  <p className="text-sm" style={{ color: theme === 'dark' ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.6)' }}>{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

        </div>

        {/* Footer */}
        <Footer />
      </div>
    </main>
  );
}
