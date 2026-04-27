import { Shield } from 'lucide-react';

export function Navbar({ currentScreen, onNavigate }: { currentScreen: string, onNavigate: (screen: string) => void }) {
  return (
    <nav className="fixed top-0 left-0 right-0 h-20 glass-nav z-50 px-6 md:px-8 flex items-center justify-between border-b border-white/10 shadow-lg">
      <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('dashboard')}>
        <div className="w-10 h-10 bg-gradient-to-tr from-secondary to-accent rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(34,211,238,0.4)]">
          <Shield className="w-6 h-6 text-white" />
        </div>
        <span className="text-2xl font-bold tracking-tight text-white flex items-center hidden sm:flex">
          MediChain<span className="text-accent">.ai</span>
        </span>
      </div>

      <div className="hidden lg:flex items-center gap-10">
        <button onClick={() => onNavigate('dashboard')} className={`nav-link ${currentScreen === 'dashboard' ? 'active' : ''}`}>Home</button>
        <button onClick={() => onNavigate('checker')} className={`nav-link ${currentScreen === 'checker' ? 'active' : ''}`}>Drug Checker</button>
        <button onClick={() => onNavigate('scanner')} className={`nav-link ${currentScreen === 'scanner' ? 'active' : ''}`}>Scanner</button>
      </div>

      <div className="flex items-center gap-4">
        <button onClick={() => onNavigate('dashboard')} className="hidden sm:block px-6 py-2.5 rounded-full border border-accent text-accent font-semibold shadow-[0_0_15px_rgba(34,211,238,0.2)] hover:bg-accent hover:text-[#050A18] hover:shadow-[0_0_25px_rgba(34,211,238,0.5)] transition-all">
          Dashboard
        </button>
        <div className="w-10 h-10 rounded-full bg-slate-800 border border-white/20 overflow-hidden cursor-pointer hover:shadow-[0_0_15px_rgba(255,255,255,0.3)] transition-shadow">
          <img src="https://ui-avatars.com/api/?name=Dr+Smith&background=14B8A6&color=fff" alt="Profile" className="w-full h-full object-cover" />
        </div>
      </div>
    </nav>
  );
}
