import { motion } from 'motion/react';
import { Pill, AlertTriangle, CheckCircle, Info } from 'lucide-react';

interface InteractionResult {
  id: string;
  drugs: string[];
  riskLevel: 'safe' | 'caution' | 'danger';
  explanation: string;
}

interface ResultCardProps {
  data: InteractionResult;
  delay?: number;
}

export function ResultCard({ data, delay = 0 }: ResultCardProps) {
  const { drugs, riskLevel, explanation } = data;

  const colors = {
    safe: 'bg-green-500/10 border-green-500/20 text-green-400',
    caution: 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400',
    danger: 'bg-red-500/10 border-red-500/20 text-red-500',
  };

  const icons = {
    safe: <CheckCircle className="w-5 h-5 text-green-500" />,
    caution: <Info className="w-5 h-5 text-yellow-500" />,
    danger: <AlertTriangle className="w-5 h-5 text-red-500" />,
  };

  const indicatorColors = {
    safe: 'bg-green-500',
    caution: 'bg-yellow-500',
    danger: 'bg-red-500',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: 'easeOut' }}
      className={`glass p-4 rounded-xl flex items-center gap-4 hover:scale-[1.01] transition-transform`}
    >
      <div className={`w-2 h-12 rounded-full ${indicatorColors[riskLevel]}`}></div>
      
      <div className="flex-1">
        <div className="mb-1 text-sm">
          {drugs.map((drug, idx) => (
             <span key={idx}>
               <span className="text-white font-bold">{drug}</span>
               {idx < drugs.length - 1 && <span className="text-gray-500 mx-1">+</span>}
             </span>
          ))}
        </div>
        <div className={`text-xs font-medium leading-relaxed ${colors[riskLevel].split(' ')[2]}`}>
          {explanation}
        </div>
      </div>
      <button className="px-3 py-1 bg-white/5 border border-white/10 rounded text-[10px] font-bold text-white hover:bg-white/10 transition-colors">
        VIEW DETAILS
      </button>
    </motion.div>
  );
}
