'use client';

import { useTheme } from '@/components/ThemeProvider/ThemeProvider';
import PlasmaWrapper from '@/components/Plasma/PlasmaWrapper';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';

export default function ContactPage() {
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
        <div className="max-w-5xl mx-auto px-4 sm:px-6 w-full">
          <div className="text-center mb-10 sm:mb-16">
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4 sm:mb-6" style={{ color: theme === 'dark' ? 'white' : 'black' }}>
              Contact Us
            </h1>
            <p className="text-base sm:text-lg px-2" style={{ color: theme === 'dark' ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.6)' }}>
              Have questions about our enterprise plans, need technical support, or just want to say hi? We're here to help.
            </p>
          </div>
          
          <div 
            className="p-6 sm:p-8 md:p-12 rounded-[24px] sm:rounded-[32px] backdrop-blur-xl transition-colors duration-300 flex flex-col md:flex-row gap-8 sm:gap-12"
            style={{
              backgroundColor: theme === 'dark' ? 'rgba(15,15,17,0.7)' : 'rgba(255,255,255,0.7)',
              border: theme === 'dark' ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)',
              boxShadow: theme === 'dark' ? '0 20px 40px rgba(0,0,0,0.5)' : '0 20px 40px rgba(0,0,0,0.05)',
            }}
          >
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-8" style={{ color: theme === 'dark' ? 'white' : 'black' }}>Get in Touch</h2>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)' }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={theme === 'dark' ? 'white' : 'black'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                  </div>
                  <div>
                    <p className="text-sm" style={{ color: theme === 'dark' ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.5)' }}>Email</p>
                    <span className="font-medium text-lg" style={{ color: theme === 'dark' ? 'white' : 'black' }}>support@safeapp.com</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)' }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={theme === 'dark' ? 'white' : 'black'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  </div>
                  <div>
                    <p className="text-sm" style={{ color: theme === 'dark' ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.5)' }}>Phone</p>
                    <span className="font-medium text-lg" style={{ color: theme === 'dark' ? 'white' : 'black' }}>+1 (555) 123-4567</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)' }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={theme === 'dark' ? 'white' : 'black'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  </div>
                  <div>
                    <p className="text-sm" style={{ color: theme === 'dark' ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.5)' }}>Office</p>
                    <span className="font-medium text-lg" style={{ color: theme === 'dark' ? 'white' : 'black' }}>123 Safety Blvd, Suite 400<br/>San Francisco, CA 94107</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex-1">
              <form className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
                <input type="text" placeholder="Your Name" className={`w-full px-5 py-4 rounded-xl bg-transparent outline-none transition-all focus:ring-2 ${theme === 'dark' ? 'focus:ring-white/20' : 'focus:ring-black/20'}`} style={{ border: theme === 'dark' ? '1px solid rgba(255,255,255,0.2)' : '1px solid rgba(0,0,0,0.2)', color: theme === 'dark' ? 'white' : 'black' }} />
                <input type="email" placeholder="Email Address" className={`w-full px-5 py-4 rounded-xl bg-transparent outline-none transition-all focus:ring-2 ${theme === 'dark' ? 'focus:ring-white/20' : 'focus:ring-black/20'}`} style={{ border: theme === 'dark' ? '1px solid rgba(255,255,255,0.2)' : '1px solid rgba(0,0,0,0.2)', color: theme === 'dark' ? 'white' : 'black' }} />
                <textarea placeholder="Your Message" rows={5} className={`w-full px-5 py-4 rounded-xl bg-transparent outline-none transition-all focus:ring-2 ${theme === 'dark' ? 'focus:ring-white/20' : 'focus:ring-black/20'} resize-none`} style={{ border: theme === 'dark' ? '1px solid rgba(255,255,255,0.2)' : '1px solid rgba(0,0,0,0.2)', color: theme === 'dark' ? 'white' : 'black' }}></textarea>
                <button type="submit" className="w-full py-4 mt-2 rounded-xl font-bold transition-all hover:opacity-90 active:scale-[0.98] shadow-lg" style={{ backgroundColor: theme === 'dark' ? 'white' : 'black', color: theme === 'dark' ? 'black' : 'white', boxShadow: theme === 'dark' ? '0 10px 20px rgba(255,255,255,0.1)' : '0 10px 20px rgba(0,0,0,0.15)' }}>Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
