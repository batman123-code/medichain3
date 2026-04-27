/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SplashScreen } from './components/SplashScreen';
import { Dashboard } from './components/Dashboard';
import { DrugChecker } from './components/DrugChecker';
import { Scanner } from './components/Scanner';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { FloatingPaths } from './components/ui/background-paths';

type Screen = 'splash' | 'dashboard' | 'checker' | 'scanner';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');

  const containerVariants = {
    initial: { opacity: 0, scale: 0.98, filter: 'blur(10px)' },
    animate: { opacity: 1, scale: 1, filter: 'blur(0px)' },
    exit: { opacity: 0, scale: 1.02, filter: 'blur(10px)' },
  };

  return (
    <div className="w-full min-h-screen relative overflow-x-hidden text-text-light bg-bg-start">
      <AnimatePresence mode="wait">
        {currentScreen === 'splash' ? (
          <SplashScreen key="splash" onComplete={() => setCurrentScreen('dashboard')} />
        ) : (
          <motion.div
             key="main"
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ duration: 0.8 }}
             className="min-h-screen flex flex-col relative"
          >
            {/* Background patterns & glows */}
            <div className="fixed inset-0 bg-dots opacity-[0.15] pointer-events-none z-0" />
            <div className="fixed inset-0 opacity-30 mix-blend-screen pointer-events-none origin-center scale-150 z-0">
                <FloatingPaths position={1} />
                <FloatingPaths position={-1} />
            </div>
            <div className="fixed -top-[20%] -left-[10%] w-[50%] h-[50%] bg-secondary/20 rounded-full blur-[150px] pointer-events-none z-0" />
            <div className="fixed top-[30%] -right-[10%] w-[50%] h-[50%] bg-accent/20 rounded-full blur-[150px] pointer-events-none z-0" />

            {/* Navigation */}
            <Navbar currentScreen={currentScreen} onNavigate={(s) => setCurrentScreen(s as Screen)} />
            <Sidebar currentScreen={currentScreen} onNavigate={(s) => setCurrentScreen(s as Screen)} />
            
            {/* Main Content Area */}
            <div className="flex-1 w-full relative z-10 pt-24 pb-24 md:pb-6 md:pl-32 lg:pl-32 flex flex-col max-w-[1600px] mx-auto">
              <AnimatePresence mode="wait">
                {currentScreen === 'dashboard' && (
                  <motion.div
                    key="dashboard"
                    variants={containerVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={{ duration: 0.4, ease: 'easeInOut' }}
                    className="w-full h-full"
                  >
                    <Dashboard onNavigate={(screen) => setCurrentScreen(screen)} />
                  </motion.div>
                )}

                {currentScreen === 'checker' && (
                  <motion.div
                    key="checker"
                    variants={containerVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={{ duration: 0.4, ease: 'easeInOut' }}
                    className="w-full h-full flex flex-col items-center justify-center pt-10"
                  >
                    <div className="w-full max-w-4xl mx-auto">
                      <DrugChecker onBack={() => setCurrentScreen('dashboard')} />
                    </div>
                  </motion.div>
                )}

                {currentScreen === 'scanner' && (
                  <motion.div
                    key="scanner"
                    variants={containerVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={{ duration: 0.4, ease: 'easeInOut' }}
                    className="w-full h-full flex flex-col items-center justify-center pt-10"
                  >
                    <div className="w-full max-w-4xl mx-auto">
                      <Scanner onBack={() => setCurrentScreen('dashboard')} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
