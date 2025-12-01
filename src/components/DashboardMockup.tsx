import { CheckCircle2, TrendingDown, AlertTriangle } from 'lucide-react';
import { motion } from 'motion/react';

export function DashboardMockup() {
  return (
    <div className="relative rounded-xl overflow-hidden shadow-2xl bg-[#0a0d20] border border-purple-500/30">
      {/* Browser Chrome */}
      <div className="h-10 bg-[#1a1d35] border-b border-purple-900/50 flex items-center px-4 space-x-2">
        <div className="flex space-x-2">
          <div className="w-3 h-3 bg-red-500 rounded-full" />
          <div className="w-3 h-3 bg-yellow-500 rounded-full" />
          <div className="w-3 h-3 bg-green-500 rounded-full" />
        </div>
        <div className="flex-1 flex justify-center">
          <div className="px-4 py-1 bg-[#0a0d20]/50 rounded text-xs text-slate-400 font-mono">
            app.irame.ai/dashboard
          </div>
        </div>
      </div>

      {/* Dashboard Content */}
      <div className="bg-gradient-to-br from-[#0a0d20] via-[#1a1d35] to-[#0a0d20] p-6">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-white text-xl mb-1">Audit Control Center - Q3 2025</h3>
            <p className="text-slate-400 text-sm">Last updated: 2 minutes ago</p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 rounded-lg">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-emerald-400 text-sm">Live Monitoring Active</span>
          </div>
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {/* Coverage Metric */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-br from-emerald-500/5 to-emerald-600/10 border border-emerald-500/20 rounded-lg p-4"
          >
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <span className="text-slate-300 text-sm">Population Coverage</span>
            </div>
            <div className="text-3xl text-emerald-400 mb-1">100%</div>
            <div className="text-slate-400 text-xs">42,031 Transactions Tested</div>
          </motion.div>

          {/* Control Failures */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-br from-cyan-500/5 to-cyan-600/10 border border-cyan-500/20 rounded-lg p-4"
          >
            <div className="flex items-center gap-2 mb-2">
              <TrendingDown className="w-5 h-5 text-cyan-400" />
              <span className="text-slate-300 text-sm">Control Failures</span>
            </div>
            <div className="text-3xl text-cyan-400 mb-1">0</div>
            <div className="text-slate-400 text-xs flex items-center gap-1">
              <span className="text-emerald-400">↓ 94%</span> vs. last month
            </div>
          </motion.div>

          {/* Audit Trail */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-br from-purple-500/5 to-purple-600/10 border border-purple-500/20 rounded-lg p-4"
          >
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="w-5 h-5 text-purple-400" />
              <span className="text-slate-300 text-sm">Exceptions Flagged</span>
            </div>
            <div className="text-3xl text-purple-400 mb-1">12</div>
            <div className="text-slate-400 text-xs">Pending Review (Low Risk)</div>
          </motion.div>
        </div>

        {/* Control Failures Chart */}
        <div className="bg-[#1a1d35]/50 border border-purple-500/20 rounded-lg p-4 mb-6">
          <h4 className="text-white text-sm mb-4">Control Failures - Last 30 Days</h4>
          
          {/* Chart Area */}
          <div className="relative h-32">
            {/* Grid Lines */}
            <div className="absolute inset-0 flex flex-col justify-between">
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="h-px bg-slate-700/30" />
              ))}
            </div>

            {/* Y-axis labels */}
            <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-xs text-slate-500 -ml-8">
              <span>40</span>
              <span>30</span>
              <span>20</span>
              <span>10</span>
              <span>0</span>
            </div>

            {/* Line Chart SVG */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 100" preserveAspectRatio="none">
              {/* Gradient Fill */}
              <defs>
                <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="rgb(34, 211, 238)" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="rgb(34, 211, 238)" stopOpacity="0" />
                </linearGradient>
              </defs>
              
              {/* Area under curve */}
              <path
                d="M 0 20 L 30 25 L 60 30 L 90 38 L 120 50 L 150 65 L 180 80 L 210 90 L 240 95 L 270 98 L 300 100 L 300 100 L 0 100 Z"
                fill="url(#chartGradient)"
              />
              
              {/* Line */}
              <path
                d="M 0 20 L 30 25 L 60 30 L 90 38 L 120 50 L 150 65 L 180 80 L 210 90 L 240 95 L 270 98 L 300 100"
                fill="none"
                stroke="rgb(34, 211, 238)"
                strokeWidth="2"
                className="drop-shadow-lg"
              />
              
              {/* Data Points */}
              {[
                { x: 0, y: 20 },
                { x: 60, y: 30 },
                { x: 120, y: 50 },
                { x: 180, y: 80 },
                { x: 240, y: 95 },
                { x: 300, y: 100 }
              ].map((point, i) => (
                <circle
                  key={i}
                  cx={point.x}
                  cy={point.y}
                  r="3"
                  fill="rgb(34, 211, 238)"
                  className="drop-shadow-lg"
                />
              ))}
            </svg>
          </div>

          {/* X-axis labels */}
          <div className="flex justify-between mt-2 text-xs text-slate-500">
            <span>30d ago</span>
            <span>20d</span>
            <span>10d</span>
            <span>Today</span>
          </div>
        </div>

        {/* Data Table */}
        <div className="bg-[#1a1d35]/50 border border-purple-500/20 rounded-lg overflow-hidden">
          <div className="px-4 py-3 bg-[#0a0d20]/80 border-b border-purple-500/20">
            <h4 className="text-white text-sm">Active Control Tests</h4>
          </div>
          
          {/* Table Header */}
          <div className="grid grid-cols-12 gap-4 px-4 py-3 bg-[#1a1d35]/80 border-b border-purple-500/10 text-xs text-slate-400">
            <div className="col-span-3">Control ID</div>
            <div className="col-span-3">Client Organization</div>
            <div className="col-span-3">Sample Size</div>
            <div className="col-span-3">Status</div>
          </div>

          {/* Table Rows */}
          {[
            { id: 'HVL_GL_01', source: 'Havells India', size: '14,200 (Full Pop)', status: 'passed', time: '2m ago' },
            { id: 'PWC_AR_03', source: 'PwC Compliance', size: '8,431 (Full Pop)', status: 'passed', time: '5m ago' },
            { id: 'EMR_REV_05', source: 'Emaar Properties', size: '19,400 (Full Pop)', status: 'passed', time: '8m ago' },
            { id: 'PTM_AP_02', source: 'Paytm Payments', size: '12,892 (Full Pop)', status: 'review', time: '12m ago' }
          ].map((row, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="grid grid-cols-12 gap-4 px-4 py-3 border-b border-purple-500/5 hover:bg-purple-500/5 transition-colors text-sm"
            >
              <div className="col-span-3 text-cyan-400 font-mono text-xs">{row.id}</div>
              <div className="col-span-3 text-slate-300 text-xs">{row.source}</div>
              <div className="col-span-3 text-emerald-400 text-xs">{row.size}</div>
              <div className="col-span-3 flex items-center gap-2">
                {row.status === 'passed' ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-400 text-xs">Passed</span>
                    <span className="text-slate-500 text-xs">• {row.time}</span>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-4 h-4 text-amber-400" />
                    <span className="text-amber-400 text-xs">Review</span>
                    <span className="text-slate-500 text-xs">• {row.time}</span>
                  </>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer Stats */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-purple-500/10">
          <div className="text-xs text-slate-500">
            Audit trail: <span className="text-slate-400">Immutable log enabled</span>
          </div>
          <div className="text-xs text-slate-500">
            Deterministic logic: <span className="text-emerald-400">100% reproducible</span>
          </div>
        </div>
      </div>
    </div>
  );
}