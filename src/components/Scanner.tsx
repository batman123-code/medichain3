import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, ScanLine, X, ShieldCheck, ShieldAlert, ChevronLeft } from 'lucide-react';

export function Scanner({ onBack }: { onBack: () => void }) {
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<'idle' | 'verified' | 'fake'>('idle');

  const handleScan = () => {
    setScanning(true);
    setResult('idle');
    
    // Simulate scan delay
    setTimeout(() => {
      setScanning(false);
      // Randomly choose verified or fake for demonstration
      setResult(Math.random() > 0.5 ? 'verified' : 'fake');
    }, 2500);
  };

  return (
    <div className="flex flex-col">
      <main className="flex-1 flex flex-col items-center justify-center p-6 pb-12 relative overflow-hidden">
        
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold text-white mb-4 tracking-tight">Counterfeit Scanner</h2>
          <p className="text-gray-400 max-w-md mx-auto">Verify the authenticity of your medication by aligning the barcode within the frame below.</p>
        </div>

        {/* Camera Viewfinder (Simulated) */}
        <div className="relative w-full max-w-sm aspect-[3/4] rounded-2xl overflow-hidden glass shadow-2xl">
          {/* Simulated Camera Feed Background */}
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/20 via-black/50 to-black"></div>
          
          {/* Corner Markers */}
          <div className="absolute top-6 left-6 w-12 h-12 border-t-4 border-l-4 border-accent/70 rounded-tl-xl" />
          <div className="absolute top-6 right-6 w-12 h-12 border-t-4 border-r-4 border-accent/70 rounded-tr-xl" />
          <div className="absolute bottom-6 left-6 w-12 h-12 border-b-4 border-l-4 border-accent/70 rounded-bl-xl" />
          <div className="absolute bottom-6 right-6 w-12 h-12 border-b-4 border-r-4 border-accent/70 rounded-br-xl" />

          {/* Scanning Animation */}
          <AnimatePresence>
            {scanning && (
              <motion.div
                initial={{ top: '0%', opacity: 0 }}
                animate={{ top: ['0%', '100%', '0%'], opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 3, ease: 'linear', repeat: Infinity }}
                className="absolute left-0 right-0 h-1 bg-accent shadow-[0_0_15px_rgba(34,211,238,0.8)] z-10"
              />
            )}
          </AnimatePresence>

          {/* Guidelines */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-3/4 h-32 border-2 border-dashed border-white/20 rounded-lg flex items-center justify-center">
               {!scanning && result === 'idle' && (
                 <span className="text-white/40 text-sm tracking-widest uppercase font-semibold">Align Barcode</span>
               )}
            </div>
          </div>

          {/* Result Overlay */}
          <AnimatePresence>
            {result !== 'idle' && !scanning && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.1 }}
                className="absolute inset-0 flex flex-col items-center justify-center p-6 bg-black/60 backdrop-blur-sm z-20"
              >
                {result === 'verified' ? (
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex flex-col items-center text-emerald-400"
                  >
                    <div className="w-24 h-24 rounded-full bg-emerald-500/20 flex items-center justify-center mb-4 relative shadow-[0_0_30px_rgba(16,185,129,0.3)]">
                      <motion.div 
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: [0.8, 1.2, 1], opacity: [0, 1, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="absolute inset-0 rounded-full bg-emerald-500/30"
                      />
                      <ShieldCheck className="w-12 h-12 relative z-10" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-white mb-2 tracking-tight">Authentic Product</h3>
                    <p className="text-emerald-400/80 text-center font-mono text-sm tracking-wide">
                      Batch #VX-992A Verified
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex flex-col items-center text-danger"
                  >
                    <div className="w-24 h-24 rounded-full bg-danger/20 flex items-center justify-center mb-4 relative shadow-[0_0_30px_rgba(239,68,68,0.3)]">
                       <motion.div 
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 0.6, repeat: Infinity }}
                        className="absolute inset-0 rounded-full bg-danger/30"
                      />
                      <ShieldAlert className="w-12 h-12 relative z-10" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-white mb-2 tracking-tight">Counterfeit Alert</h3>
                    <p className="text-danger/80 text-center text-sm font-medium">
                      This product does not match our secure blockchain records.
                    </p>
                  </motion.div>
                )}
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setResult('idle')}
                  className="mt-8 px-6 py-2 rounded-full border border-white/20 text-white/80 hover:bg-white/10 transition-colors"
                >
                  <X className="w-5 h-5 mx-auto mb-1" />
                  <span className="text-xs uppercase tracking-widest">Close</span>
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Action Button */}
        <div className="mt-12">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleScan}
            disabled={scanning}
            className={`
              relative flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-lg shadow-lg
              ${scanning 
                ? 'bg-black/30 text-gray-400 cursor-not-allowed border border-white/10' 
                : 'bg-secondary text-white shadow-secondary/20 hover:bg-teal-400 transition-colors'}
            `}
          >
            {/* Ripple background effect */}
            {scanning && (
              <motion.div 
                animate={{ scale: [1, 3], opacity: [0.5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut' }}
                className="absolute inset-0 bg-white rounded-full origin-center"
              />
            )}
            <ScanLine className="w-6 h-6 relative z-10" />
            <span className="relative z-10">{scanning ? 'Scanning...' : 'Scan Medication'}</span>
          </motion.button>
        </div>
      </main>
    </div>
  );
}
