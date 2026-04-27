import { motion } from 'motion/react';
import { Home, Pill, ScanLine } from 'lucide-react';

interface SidebarProps {
  currentScreen: string;
  onNavigate: (screen: string) => void;
}

export function Sidebar({ currentScreen, onNavigate }: SidebarProps) {
  const menu = [
    { id: 'dashboard', icon: Home, label: 'Home' },
    { id: 'checker', icon: Pill, label: 'Drug Checker' },
    { id: 'scanner', icon: ScanLine, label: 'Scanner' },
  ];

  return (
    <>
      <motion.aside
        animate={{ y: [-5, 5, -5] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="fixed top-[104px] left-6 bottom-6 w-20 glass-floating rounded-[2rem] hidden md:flex flex-col items-center py-8 z-40 border border-white/10 shadow-[inset_0_0_20px_rgba(255,255,255,0.05),0_15px_35px_rgba(0,0,0,0.5)]"
        style={{ perspective: 1000 }}
      >
        <div className="flex flex-col gap-6 w-full px-3 relative">
          {menu.map((item) => {
            const isActive = currentScreen === item.id;
            const Icon = item.icon;
            return (
              <div key={item.id} className="relative flex justify-center w-full">
                {isActive && (
                  <motion.div
                    layoutId="active-indicator"
                    className="absolute inset-x-2 inset-y-0 bg-accent/20 rounded-xl shadow-[0_0_20px_rgba(34,211,238,0.3)] border border-accent/30"
                    initial={false}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
                <motion.button
                  whileHover={{ scale: 1.15, z: 20 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => onNavigate(item.id)}
                  className={`relative p-3 rounded-xl transition-colors duration-300 w-full flex justify-center items-center ${
                    isActive ? 'text-accent drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]' : 'text-gray-500 hover:text-accent drop-shadow-none'
                  }`}
                  title={item.label}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <Icon className="w-6 h-6" />
                </motion.button>
              </div>
            );
          })}
        </div>
      </motion.aside>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 glass-nav border-t border-white/10 z-50 px-6 py-4 flex justify-between items-center pb-safe">
          {menu.map((item) => {
            const isActive = currentScreen === item.id;
            const Icon = item.icon;
            return (
               <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`p-3 rounded-xl transition-all ${
                    isActive ? 'text-accent bg-accent/20 glow-cyan border border-accent/30' : 'text-gray-500 hover:text-white'
                  }`}
                >
                  <Icon className="w-6 h-6" />
                </button>
            )
          })}
      </nav>
    </>
  );
}
