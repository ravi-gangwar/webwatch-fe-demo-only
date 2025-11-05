import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, RefreshCw, Globe, TrendingUp, Activity } from 'lucide-react';
import { MonitoringResult } from '../types';
import {
  getMonitoringResults,
  deleteMonitoringResult,
  generateLatencyData,
  calculateAvgLatency,
  generateAIInsight,
  saveMonitoringResult,
} from '../utils/monitoring';

const Dashboard = () => {
  const [results, setResults] = useState<MonitoringResult[]>([]);

  useEffect(() => {
    loadResults();
  }, []);

  const loadResults = () => {
    setResults(getMonitoringResults());
  };

  const handleDelete = (id: string) => {
    deleteMonitoringResult(id);
    loadResults();
  };

  const handleRefresh = (result: MonitoringResult) => {
    const regions = generateLatencyData();
    const updatedResult: MonitoringResult = {
      ...result,
      timestamp: Date.now(),
      uptime: Math.floor(Math.random() * 3) + 97,
      avgLatency: calculateAvgLatency(regions),
      regions,
      aiInsight: generateAIInsight(regions),
    };
    saveMonitoringResult(updatedResult);
    loadResults();
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2">
            Dashboard
          </h1>
          <p className="text-slate-400 text-lg">
            Monitor all your websites in one place
          </p>
        </motion.div>

        {results.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-slate-800/50 rounded-2xl p-12 border border-slate-700 text-center"
          >
            <Globe className="w-16 h-16 text-slate-600 mx-auto mb-4" />
            <h3 className="text-2xl font-semibold text-slate-300 mb-2">No websites monitored yet</h3>
            <p className="text-slate-500">Start monitoring websites to see them here</p>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence>
              {results.map((result, index) => (
                <motion.div
                  key={result.id}
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -20 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl p-6 border border-cyan-500/20 shadow-lg hover:shadow-cyan-500/20 transition-all"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <motion.div
                        animate={{
                          boxShadow: [
                            '0 0 20px rgba(6, 182, 212, 0.3)',
                            '0 0 30px rgba(6, 182, 212, 0.5)',
                            '0 0 20px rgba(6, 182, 212, 0.3)',
                          ],
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center"
                      >
                        <Globe className="w-6 h-6 text-white" />
                      </motion.div>
                      <div>
                        <h3 className="text-white font-semibold text-lg">{result.url}</h3>
                        <p className="text-slate-500 text-xs">
                          {new Date(result.timestamp).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 mb-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-green-400" />
                        <span className="text-slate-400 text-sm">Uptime</span>
                      </div>
                      <span className="text-green-400 font-bold">{result.uptime}%</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Activity className="w-4 h-4 text-cyan-400" />
                        <span className="text-slate-400 text-sm">Avg Latency</span>
                      </div>
                      <span className="text-cyan-400 font-bold">{result.avgLatency}ms</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <motion.div
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="w-2 h-2 rounded-full bg-green-400 shadow-lg shadow-green-400/50"
                        />
                        <span className="text-slate-400 text-sm">Status</span>
                      </div>
                      <span className="text-green-400 font-bold">UP</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleRefresh(result)}
                      className="flex-1 px-4 py-2 bg-cyan-500/20 text-cyan-400 rounded-lg hover:bg-cyan-500/30 transition-all flex items-center justify-center gap-2 border border-cyan-500/30"
                    >
                      <RefreshCw className="w-4 h-4" />
                      Refresh
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleDelete(result.id)}
                      className="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-all border border-red-500/30"
                    >
                      <Trash2 className="w-4 h-4" />
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
