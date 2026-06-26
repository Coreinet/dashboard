'use client';

import PlasmaWrapper from '@/components/Plasma/PlasmaWrapper';
import { useTheme } from '@/components/ThemeProvider/ThemeProvider';
import SafeDashboard from '@/components/SafeDashboard/SafeDashboard';
import { hexToRgba } from '@/components/SafeDashboard/theme';

export default function DashboardPage() {
  return <DashboardContent />;
}

function DashboardContent() {
  const { theme, bgStyle, primaryColor } = useTheme();
  const isDark = theme === 'dark';

  return (
    <main
      className="relative min-h-screen overflow-hidden transition-colors duration-500"
      style={{ backgroundColor: isDark ? '#000000' : '#f0eded' }}
    >
      {/* Background conditionally rendered based on user setting */}
      {bgStyle === 'plasma' && (
        <div className="absolute inset-0 z-0">
          <PlasmaWrapper fullscreen />
        </div>
      )}
      {bgStyle === 'mesh' && (
        <div 
          className="absolute inset-0 z-0 opacity-50 transition-all duration-700" 
          style={{ 
            background: `radial-gradient(circle at 20% 30%, ${hexToRgba(primaryColor, 0.6)} 0%, transparent 50%), radial-gradient(circle at 80% 70%, ${hexToRgba(primaryColor, 0.4)} 0%, transparent 50%)`, 
            filter: 'blur(80px)' 
          }} 
        />
      )}
      {bgStyle === 'dots' && (
        <div 
          className="absolute inset-0 z-0 transition-opacity duration-700" 
          style={{ 
            opacity: isDark ? 0.15 : 0.25,
            backgroundImage: `radial-gradient(${primaryColor} 2px, transparent 2px)`,
            backgroundSize: '32px 32px'
          }} 
        />
      )}
      {bgStyle === 'grid' && (
        <div 
          className="absolute inset-0 z-0 transition-opacity duration-700" 
          style={{ 
            opacity: isDark ? 0.1 : 0.2,
            backgroundImage: `linear-gradient(${hexToRgba(primaryColor, 0.5)} 1px, transparent 1px), linear-gradient(90deg, ${hexToRgba(primaryColor, 0.5)} 1px, transparent 1px)`,
            backgroundSize: '32px 32px',
            backgroundPosition: 'center center'
          }} 
        />
      )}
      {bgStyle === 'aurora' && (
        <div 
          className="absolute inset-0 z-0 opacity-50 transition-all duration-700" 
          style={{ 
            background: `linear-gradient(135deg, ${hexToRgba(primaryColor, 0.3)} 0%, transparent 40%), linear-gradient(225deg, ${hexToRgba(primaryColor, 0.4)} 0%, transparent 50%), linear-gradient(315deg, ${hexToRgba(primaryColor, 0.2)} 0%, transparent 40%)`, 
            filter: 'blur(100px)' 
          }} 
        />
      )}

      {/* Extra tint so glass cards stay readable */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background: isDark
            ? 'rgba(0,0,0,0.25)'
            : 'rgba(240,237,237,0.2)',
        }}
      />

      {/* Dashboard */}
      <div className="relative z-10 h-screen">
        <SafeDashboard />
      </div>
    </main>
  );
}
