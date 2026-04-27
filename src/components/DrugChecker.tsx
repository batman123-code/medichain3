import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Mic, Plus, Trash2, ArrowRight, Loader2, ChevronLeft } from 'lucide-react';
import { ResultCard } from './ResultCard';

export function DrugChecker({ onBack }: { onBack: () => void }) {
  const [query, setQuery] = useState('');
  const [drugs, setDrugs] = useState<string[]>(['Lisinopril', 'Ibuprofen']);
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState<any[] | null>(null);

  const handleAdd = () => {
    if (query.trim() && !drugs.includes(query.trim())) {
      setDrugs([...drugs, query.trim()]);
    }
    setQuery('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleAdd();
  };

  const handleRemove = (index: number) => {
    setDrugs(drugs.filter((_, i) => i !== index));
  };

  const handleAnalyze = async () => {
    if (drugs.length < 2) return;
    setAnalyzing(true);
    setResults(null);
    
    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ medicines: drugs }),
      });

      if (!response.ok) {
        throw new Error(`API error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log("API DATA:", data);

      setResults(data.results || []);
    } catch (error) {
      console.error("Fetch Error:", error);
      setResults([{
        id: "error_fallback",
        drugs,
        riskLevel: "danger",
        explanation: "Unable to connect to the analysis service at this time. Please try again later."
      }]);
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="flex flex-col">
      <main className="flex-1 overflow-y-auto px-6 pb-24">
        <div className="text-center mb-10 pt-4">
          <h2 className="text-4xl font-bold text-white mb-4 tracking-tight">Drug Interaction Checker</h2>
          <p className="text-gray-400 max-w-md mx-auto">Analyze complex chemical interactions across multiple prescriptions instantly with AI-driven precision.</p>
        </div>
        
        {/* Input Section */}
        <div className="glass rounded-2xl p-5 mb-8">
          <div className="relative flex items-center mb-4">
            <Search className="absolute left-4 text-gray-400 w-5 h-5" />
            <input 
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Add medicine..."
              className="w-full bg-black/30 border border-white/10 rounded-lg py-4 pl-12 pr-12 text-white placeholder-gray-500 focus:border-secondary outline-none transition-all text-sm"
            />
            <button 
              className="absolute right-4 text-gray-400 hover:text-white transition-colors"
              title="Voice Input"
            >
              <Mic className="w-5 h-5" />
            </button>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            <AnimatePresence>
              {drugs.map((drug, index) => (
                <motion.div
                  key={drug}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="flex items-center gap-2 bg-secondary/10 border border-secondary/20 px-3 py-1.5 rounded-lg text-secondary shadow-sm"
                >
                  <span className="text-xs font-bold">{drug}</span>
                  <button onClick={() => handleRemove(index)} className="text-secondary/70 hover:text-secondary focus:outline-none">
                    <XIcon className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
            
            <button 
              onClick={handleAdd}
              disabled={!query.trim()}
              className="flex items-center justify-center w-8 h-8 rounded-lg border border-dashed border-white/20 text-gray-500 disabled:opacity-50 hover:bg-white/5 transition-all"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleAnalyze}
            disabled={drugs.length < 2 || analyzing}
            className={`
              w-full flex items-center justify-center gap-2 py-3 rounded-lg font-bold text-sm shadow-lg
              ${drugs.length < 2 
                ? 'bg-black/30 border border-white/10 text-gray-500 cursor-not-allowed' 
                : 'bg-secondary text-white shadow-secondary/20 hover:bg-teal-400 transition-colors'}
            `}
          >
            {analyzing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Analyzing interactions...</span>
              </>
            ) : (
              <>
                <span>Analyze Interactions</span>
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </motion.button>
        </div>

        {/* Results Section */}
        <div className="space-y-4">
          <AnimatePresence>
            {results && results.length > 0 ? (
              results.map((item: any, index: number) => (
                <ResultCard 
                  key={item.id || index} 
                  data={item}
                  delay={index * 0.15} 
                />
              ))
            ) : results && results.length === 0 ? (
              <div className="text-center py-12 opacity-50">
                <ShieldCheckIcon className="w-12 h-12 mx-auto mb-4 opacity-50 text-gray-400" />
                <p className="font-medium tracking-wide leading-relaxed text-gray-400">
                  No interactions found between these medications.
                </p>
              </div>
            ) : null}
          </AnimatePresence>

           {!results && !analyzing && drugs.length >= 2 && (
             <div className="text-center py-12 opacity-50">
               <ShieldCheckIcon className="w-12 h-12 mx-auto mb-4 opacity-50" />
               <p className="font-medium tracking-wide leading-relaxed">
                 Add your medications and hit analyze to detect<br/>potential negative interactions.
               </p>
             </div>
           )}
        </div>
      </main>
    </div>
  );
}

// Simple internal icon components
function XIcon(props: any) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>;
}

function ShieldCheckIcon(props: any) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>;
}
