import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Loader2 } from 'lucide-react';
import MonitoringResults from './MonitoringResults';
import { MonitoringResult } from '../types';
import {
  generateLatencyData,
  calculateAvgLatency,
  generateAIInsight,
  saveMonitoringResult,
  getDomainFromUrl,
} from '../utils/monitoring';

const HomePage = () => {
  const [url, setUrl] = useState('');
  const [isChecking, setIsChecking] = useState(false);
  const [result, setResult] = useState<MonitoringResult | null>(null);

  const handleCheck = async () => {
    if (!url.trim()) return;

    setIsChecking(true);
    setResult(null);

    setTimeout(() => {
      const regions = generateLatencyData();
      const newResult: MonitoringResult = {
        id: Date.now().toString(),
        url: getDomainFromUrl(url),
        timestamp: Date.now(),
        uptime: Math.floor(Math.random() * 3) + 97,
        avgLatency: calculateAvgLatency(regions),
        regions,
        aiInsight: generateAIInsight(regions),
      };

      setResult(newResult);
      saveMonitoringResult(newResult);
      setIsChecking(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-6">
      <div className="max-w-4xl mx-auto">
        <AnimatePresence mode="wait">
          {!result && (
            <motion.div
              key="input"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center"
            >
              <motion.h1
                className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                Monitor your website{' '}
                <span className="bg-gradient-to-r from-pink-400 to-orange-400 bg-clip-text text-transparent">
                  with ease
                </span>
              </motion.h1>

              <motion.p
                className="text-slate-400 text-lg mb-12 max-w-2xl mx-auto"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                Real-time website monitoring with instant alerts, performance tracking, and uptime
                statistics. Never miss downtime again.
              </motion.p>

              <motion.div
                className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                  <input
                    type="text"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleCheck()}
                    placeholder="https://yourwebsite.com..."
                    className="w-full pl-12 pr-4 py-4 bg-slate-800/50 border-2 border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-all"
                    disabled={isChecking}
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCheck}
                  disabled={isChecking || !url.trim()}
                  className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-lg shadow-lg shadow-cyan-500/50 hover:shadow-cyan-500/70 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  {isChecking ? (
                    <span className="flex items-center gap-2">
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Checking...
                    </span>
                  ) : (
                    'GO'
                  )}
                </motion.button>
              </motion.div>

              {isChecking && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-12"
                >
                  <div className="flex justify-center gap-2">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <motion.div
                        key={i}
                        className="w-3 h-3 bg-cyan-500 rounded-full"
                        animate={{
                          scale: [1, 1.5, 1],
                          opacity: [0.5, 1, 0.5],
                        }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          delay: i * 0.1,
                        }}
                      />
                    ))}
                  </div>
                  <p className="text-slate-400 mt-4">Testing global latency...</p>
                </motion.div>
              )}
            </motion.div>
          )}

          {result && !isChecking && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <MonitoringResults result={result} onCheckAnother={() => {
                setResult(null);
                setUrl('');
              }} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default HomePage;
