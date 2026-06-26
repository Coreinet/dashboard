'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useTheme } from '@/components/ThemeProvider/ThemeProvider';
import PlasmaWrapper from '@/components/Plasma/PlasmaWrapper';
import Navbar from '@/components/Navbar/Navbar';

export default function SignUp() {
  const { theme } = useTheme();
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <main
      className="relative min-h-screen overflow-x-hidden transition-colors duration-500 flex flex-col"
      style={{ backgroundColor: theme === 'dark' ? '#000000' : '#ffffff' }}
    >
      {/* Plasma background - fixed full screen */}
      <div className="fixed inset-0 z-0">
        <PlasmaWrapper fullscreen />
      </div>

      <Navbar />

      <div className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-6 pt-20 sm:pt-24 pb-10 sm:pb-12">
        <div
          className="w-full max-w-md p-8 md:p-10 rounded-[32px] backdrop-blur-2xl transition-colors duration-300"
          style={{
            backgroundColor: theme === 'dark' ? 'rgba(15,15,17,0.7)' : 'rgba(255,255,255,0.7)',
            border: theme === 'dark' ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)',
            boxShadow: theme === 'dark' ? '0 30px 60px rgba(0,0,0,0.6)' : '0 30px 60px rgba(0,0,0,0.08)',
          }}
        >
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2 tracking-tight" style={{ color: theme === 'dark' ? 'white' : 'black' }}>
              Create an account
            </h1>
            <p className="text-sm" style={{ color: theme === 'dark' ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.6)' }}>
              Join Safe and upgrade your safety management
            </p>
          </div>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-1.5">
              <label className="text-sm font-semibold pl-1" style={{ color: theme === 'dark' ? 'white' : 'black' }}>Full Name</label>
              <input
                type="text"
                placeholder="Jane Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={`w-full px-4 py-3 rounded-2xl bg-transparent outline-none transition-all focus:ring-2 ${theme === 'dark' ? 'focus:ring-white/20' : 'focus:ring-black/20'}`}
                style={{
                  border: theme === 'dark' ? '1px solid rgba(255,255,255,0.2)' : '1px solid rgba(0,0,0,0.2)',
                  color: theme === 'dark' ? 'white' : 'black'
                }}
              />
            </div>
            
            <div className="space-y-1.5">
              <label className="text-sm font-semibold pl-1" style={{ color: theme === 'dark' ? 'white' : 'black' }}>Company Name</label>
              <input
                type="text"
                placeholder="Acme Corp"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className={`w-full px-4 py-3 rounded-2xl bg-transparent outline-none transition-all focus:ring-2 ${theme === 'dark' ? 'focus:ring-white/20' : 'focus:ring-black/20'}`}
                style={{
                  border: theme === 'dark' ? '1px solid rgba(255,255,255,0.2)' : '1px solid rgba(0,0,0,0.2)',
                  color: theme === 'dark' ? 'white' : 'black'
                }}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-semibold pl-1" style={{ color: theme === 'dark' ? 'white' : 'black' }}>Email Address</label>
              <input
                type="email"
                placeholder="jane@acme.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full px-4 py-3 rounded-2xl bg-transparent outline-none transition-all focus:ring-2 ${theme === 'dark' ? 'focus:ring-white/20' : 'focus:ring-black/20'}`}
                style={{
                  border: theme === 'dark' ? '1px solid rgba(255,255,255,0.2)' : '1px solid rgba(0,0,0,0.2)',
                  color: theme === 'dark' ? 'white' : 'black'
                }}
              />
            </div>
            
            <div className="space-y-1.5">
              <label className="text-sm font-semibold pl-1" style={{ color: theme === 'dark' ? 'white' : 'black' }}>Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full px-4 py-3 rounded-2xl bg-transparent outline-none transition-all focus:ring-2 ${theme === 'dark' ? 'focus:ring-white/20' : 'focus:ring-black/20'}`}
                style={{
                  border: theme === 'dark' ? '1px solid rgba(255,255,255,0.2)' : '1px solid rgba(0,0,0,0.2)',
                  color: theme === 'dark' ? 'white' : 'black'
                }}
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl font-bold transition-all hover:opacity-90 active:scale-[0.98] mt-4 shadow-lg"
              style={{
                backgroundColor: theme === 'dark' ? 'white' : 'black',
                color: theme === 'dark' ? 'black' : 'white',
                boxShadow: theme === 'dark' ? '0 10px 20px rgba(255,255,255,0.1)' : '0 10px 20px rgba(0,0,0,0.15)',
              }}
            >
              Sign Up
            </button>

            <div className="relative flex items-center py-2">
              <div className="flex-grow border-t" style={{ borderColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)' }}></div>
              <span className="flex-shrink-0 mx-4 text-xs font-medium" style={{ color: theme === 'dark' ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)' }}>OR</span>
              <div className="flex-grow border-t" style={{ borderColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)' }}></div>
            </div>

            <button
              type="button"
              className="w-full py-3.5 rounded-2xl font-bold transition-all hover:bg-black/5 dark:hover:bg-white/5 active:scale-[0.98] flex items-center justify-center gap-3"
              style={{
                backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
                border: theme === 'dark' ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)',
                color: theme === 'dark' ? 'white' : 'black',
              }}
            >
              <svg viewBox="0 0 24 24" width="20" height="20" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Continue with Google
            </button>
          </form>

          <p className="text-center mt-8 text-sm" style={{ color: theme === 'dark' ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.6)' }}>
            Already have an account?{' '}
            <Link href="/signin" className="font-bold hover:underline" style={{ color: theme === 'dark' ? 'white' : 'black' }}>
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
