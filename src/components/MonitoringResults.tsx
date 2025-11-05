import { motion } from 'framer-motion';
import { Activity, Clock, TrendingUp, Sparkles, ArrowLeft } from 'lucide-react';
import { MonitoringResult } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface MonitoringResultsProps {
  result: MonitoringResult;
  onCheckAnother: () => void;
}

const MonitoringResults = ({ result, onCheckAnother }: MonitoringResultsProps) => {
  const chartData = result.regions.map(r => ({
    name: r.region,
    latency: r.latency,
  }));

  const getLatencyColor = (latency: number) => {
    if (latency < 100) return '#06b6d4';
    if (latency < 200) return '#3b82f6';
    return '#f59e0b';
  };

  return (
    <div className="space-y-6">
      <motion.button
        whileHover={{ x: -5 }}
        onClick={onCheckAnother}
        className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        Check another website
      </motion.button>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-2xl p-8 border border-cyan-500/20 shadow-2xl shadow-cyan-500/10"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">{result.url}</h2>
            <p className="text-slate-400 flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Last checked: {new Date(result.timestamp).toLocaleString()}
            </p>
          </div>
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-green-500/50"
          >
            <Activity className="w-8 h-8 text-white" />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-slate-800/50 rounded-xl p-6 border border-slate-700"
          >
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp className="w-5 h-5 text-green-400" />
              <span className="text-slate-400 text-sm">Uptime</span>
            </div>
            <p className="text-4xl font-bold text-green-400">{result.uptime}%</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-slate-800/50 rounded-xl p-6 border border-slate-700"
          >
            <div className="flex items-center gap-3 mb-2">
              <Activity className="w-5 h-5 text-cyan-400" />
              <span className="text-slate-400 text-sm">Avg Latency</span>
            </div>
            <p className="text-4xl font-bold text-cyan-400">{result.avgLatency}ms</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-slate-800/50 rounded-xl p-6 border border-slate-700"
          >
            <div className="flex items-center gap-3 mb-2">
              <Activity className="w-5 h-5 text-blue-400" />
              <span className="text-slate-400 text-sm">Status</span>
            </div>
            <p className="text-4xl font-bold text-green-400">UP</p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-8"
        >
          <h3 className="text-xl font-semibold text-white mb-4">Regional Latency</h3>
          <div className="bg-slate-800/30 rounded-xl p-6 border border-slate-700">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    border: '1px solid #334155',
                    borderRadius: '8px',
                  }}
                  labelStyle={{ color: '#e2e8f0' }}
                />
                <Bar dataKey="latency" radius={[8, 8, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={getLatencyColor(entry.latency)} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8"
        >
          {result.regions.map((region, index) => (
            <motion.div
              key={region.region}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="bg-slate-800/50 rounded-xl p-4 border border-slate-700 hover:border-cyan-500/50 transition-all"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-slate-300 font-medium">{region.region}</span>
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                  className={`w-3 h-3 rounded-full ${
                    region.status === 'up' ? 'bg-green-400' : 'bg-red-400'
                  } shadow-lg ${
                    region.status === 'up' ? 'shadow-green-400/50' : 'shadow-red-400/50'
                  }`}
                />
              </div>
              <p className="text-2xl font-bold text-cyan-400">{region.latency}ms</p>
            </motion.div>
          ))}
        </motion.div>

        {result.aiInsight && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 rounded-xl p-6 border border-purple-500/30"
          >
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-5 h-5 text-purple-400" />
              <h3 className="text-lg font-semibold text-purple-300">AI Analysis</h3>
            </div>
            <p className="text-slate-300 leading-relaxed">{result.aiInsight}</p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default MonitoringResults;
