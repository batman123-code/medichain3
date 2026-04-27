import { motion } from 'motion/react';
import { Pill, Activity, ScanLine, Shield, Hexagon, FileText, Settings, Zap, WifiOff, Lock, Globe, ClipboardList } from 'lucide-react';
import { FloatingPaths } from './ui/background-paths';

interface DashboardProps {
  onNavigate: (screen: 'checker' | 'scanner') => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const bottomFeatures = [
    { icon: Zap, title: 'Real-time Analysis', color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
    { icon: WifiOff, title: 'Offline Support', color: 'text-accent', bg: 'bg-accent/10' },
    { icon: Lock, title: 'Secure & Private', color: 'text-secondary', bg: 'bg-secondary/10' },
    { icon: Globe, title: 'Multi-language', color: 'text-blue-400', bg: 'bg-blue-400/10' },
  ];

  return (
    <div className="w-full relative z-10">
      <main className="w-full max-w-7xl mx-auto p-6 md:p-10 flex flex-col gap-20 pb-20">
        
        {/* HERO SECTION */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center mt-4">
          {/* Left: Text & Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            <h1 className="text-6xl sm:text-7xl lg:text-[5.5rem] font-extrabold tracking-tight leading-[1.1] text-white mb-6">
              Scan.<br />
              Verify.<br />
              <span className="text-gradient">Protect.</span>
            </h1>
            <p className="text-gray-400 text-lg sm:text-xl max-w-lg mb-10 font-medium leading-relaxed">
              Advanced drug safety & counterfeit detection system. Secure your supply chain with real-time AI and forensic accuracy.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <button 
                onClick={() => onNavigate('checker')}
                className="px-8 py-4 rounded-full bg-gradient-to-r from-secondary to-accent text-[#050A18] font-bold text-lg shadow-[0_0_30px_rgba(34,211,238,0.4)] hover:shadow-[0_0_50px_rgba(34,211,238,0.6)] hover:scale-105 transition-all"
              >
                Get Started
              </button>
              <button className="px-8 py-4 rounded-full border border-white/20 text-white font-bold text-lg hover:bg-white/5 hover:border-white/40 transition-all">
                Learn More
              </button>
            </div>
          </motion.div>

          {/* Right: 3D Elements & Stats */}
          <div className="lg:col-span-5 relative h-[500px] flex items-center justify-center">
            {/* Glow rings */}
            <motion.div
              animate={{ rotateX: [65, 65], rotateZ: [0, 360] }}
              transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
              className="absolute w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] rounded-full border border-secondary/20 border-l-secondary/60"
            />
            <motion.div
              animate={{ rotateX: [65, 65], rotateZ: [360, 0] }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute w-[250px] sm:w-[320px] h-[250px] sm:h-[320px] rounded-full border border-accent/20 border-r-accent/60"
            />

            {/* The 3D Capsule */}
            <motion.div
              animate={{ y: [-20, 20, -20], rotateZ: [10, 15, 10] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 w-28 h-64 rounded-full bg-gradient-to-br from-[#14B8A6] via-[#0B1E3F] to-[#22D3EE] shadow-[0_0_80px_rgba(34,211,238,0.4)] flex flex-col overflow-hidden border border-white/10"
            >
              <div className="flex-1 bg-white/10 backdrop-blur-md border-b-[0.5px] border-white/20"></div>
              <div className="flex-1 bg-black/40"></div>
              {/* 3D highlight edge */}
              <div className="absolute inset-0 rounded-full border-t border-l border-white/30 mix-blend-overlay"></div>
            </motion.div>

            {/* Floating Hexagons */}
            <motion.div animate={{ y: [-15, 15, -15], x: [-5, 10, -5], rotate: [0, 15, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} className="absolute top-12 left-12 text-accent/60 drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]">
              <Hexagon className="w-16 h-16" fill="currentColor" />
            </motion.div>
            <motion.div animate={{ y: [15, -15, 15], x: [10, -5, 10], rotate: [0, -15, 0] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }} className="absolute bottom-24 right-8 text-secondary/60 drop-shadow-[0_0_15px_rgba(20,184,166,0.5)]">
              <Hexagon className="w-20 h-20" fill="currentColor" />
            </motion.div>

            {/* Floating Stats Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="absolute bottom-4 sm:-left-12 max-w-xs w-[280px] glass-floating p-6 rounded-2xl z-20"
            >
               <div className="flex flex-col gap-5">
                 <div className="flex items-center gap-4 border-b border-white/10 pb-4">
                   <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center glow-cyan"><Activity className="w-6 h-6 text-accent" /></div>
                   <div><div className="text-2xl font-bold text-white tracking-tight">1.2M+</div><div className="text-[10px] text-accent uppercase font-bold tracking-widest mt-1">Interactions</div></div>
                 </div>
                 <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center"><Pill className="w-5 h-5 text-secondary" /></div>
                   <div><div className="text-lg font-bold text-white tracking-tight">500K+</div><div className="text-[10px] text-gray-400 uppercase tracking-widest mt-1">Medicines</div></div>
                 </div>
               </div>
            </motion.div>
          </div>
        </section>

        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-4" />

        {/* FEATURE CARDS SECTION */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1 */}
          <motion.div 
            whileHover={{ y: -8, scale: 1.02 }}
            className="glass-floating rounded-[2rem] p-8 lg:p-10 relative overflow-hidden group flex flex-col"
          >
            <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-secondary to-accent opacity-70" />
            <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="flex justify-between items-start mb-8 relative z-10">
              <div className="p-4 bg-secondary/10 rounded-2xl group-hover:shadow-[0_0_20px_rgba(20,184,166,0.3)] transition-all">
                <ClipboardList className="w-8 h-8 text-secondary" />
              </div>
            </div>
            
            <h3 className="text-3xl font-bold text-white mb-4 relative z-10">Drug Interaction Checker</h3>
            <p className="text-gray-400 mb-10 max-w-sm text-lg leading-relaxed relative z-10">
              Analyze complex chemical interactions across multiple prescriptions instantly with AI-driven precision.
            </p>
            
            <button 
              onClick={() => onNavigate('checker')} 
              className="mt-auto px-6 py-4 rounded-xl bg-secondary/10 text-secondary border border-secondary/30 hover:bg-secondary hover:text-[#050A18] transition-all font-bold text-lg group-hover:shadow-[0_0_20px_rgba(20,184,166,0.5)] relative z-10 w-full lg:w-max"
            >
              Check Interactions
            </button>
          </motion.div>

          {/* Card 2 */}
          <motion.div 
            whileHover={{ y: -8, scale: 1.02 }}
            className="glass-floating rounded-[2rem] p-8 lg:p-10 relative overflow-hidden group flex flex-col border-white/5 group-hover:border-accent/30"
          >
            <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-accent to-blue-500 opacity-70" />
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="flex justify-between items-start mb-8 relative z-10">
              <div className="p-4 bg-accent/10 rounded-2xl group-hover:shadow-[0_0_20px_rgba(34,211,238,0.3)] transition-all">
                <ScanLine className="w-8 h-8 text-accent" />
              </div>
            </div>
            
            <h3 className="text-3xl font-bold text-white mb-4 relative z-10">Counterfeit Scanner</h3>
            <p className="text-gray-400 mb-10 max-w-sm text-lg leading-relaxed relative z-10">
              Verify supply chain authenticity directly via forensic QR mapping and immutable ledger records.
            </p>
            
            <button 
              onClick={() => onNavigate('scanner')} 
              className="mt-auto px-6 py-4 rounded-xl bg-accent/10 text-accent border border-accent/30 hover:bg-accent hover:text-[#050A18] transition-all font-bold text-lg group-hover:shadow-[0_0_20px_rgba(34,211,238,0.5)] relative z-10 w-full lg:w-max"
            >
              Scan Medicine
            </button>
          </motion.div>
        </section>

        {/* BOTTOM FEATURE STRIP */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
          {bottomFeatures.map((feat, idx) => {
            const FIcon = feat.icon;
            return (
              <motion.div 
                key={idx}
                whileHover={{ y: -4, scale: 1.02 }}
                className="glass rounded-2xl p-5 flex items-center gap-4 hover:bg-white/5 transition-colors cursor-pointer"
              >
                <div className={`p-3 rounded-xl ${feat.bg} ${feat.color}`}>
                  <FIcon className="w-6 h-6" />
                </div>
                <span className="text-white font-bold tracking-wide">{feat.title}</span>
              </motion.div>
            );
          })}
        </section>

      </main>
    </div>
  );
}
