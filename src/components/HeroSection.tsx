import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const tableData = [
  { id: "PAY-8832", transaction: "AWS-IAM-99", status: "Verified", risk: "Low" },
  { id: "PAY-8833", transaction: "GCP-KMS-42", status: "Verified", risk: "Low" },
  { id: "PAY-8834", transaction: "AZURE-RBAC-17", status: "Flagged", risk: "High" },
  { id: "PAY-8835", transaction: "AWS-S3-203", status: "Verified", risk: "Low" },
];

export function HeroSection() {
  return (
    <section className="min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[45%_55%] gap-16 items-center">
          
          {/* Left Column - The Promise */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {/* Badge */}
            <div className="inline-flex items-center rounded-full border border-brand-core/20 bg-brand-core/5 px-3 py-1 text-xs font-medium text-brand-core mb-6">
              SOC 2 & ISO 27001 AUTOMATION
            </div>

            {/* H1 */}
            <h1 className="text-5xl font-bold tracking-tight text-slate-900 leading-[1.1]">
              Continuous Audit Intelligence.
            </h1>

            {/* Subtext */}
            <p className="mt-6 text-lg text-slate-500 max-w-lg">
              Replace manual sampling with 100% transaction testing. Immutable audit trails for the enterprise.
            </p>

            {/* CTA Group */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4 items-start">
              {/* Primary CTA */}
              <motion.button
                className="inline-flex items-center gap-2 bg-brand-deep hover:bg-brand-core text-white text-sm font-medium px-6 py-3 rounded-lg transition-colors shadow-lg shadow-brand-core/20"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Start Monitoring
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              {/* Secondary CTA */}
              <a
                href="#sandbox"
                className="text-sm font-medium text-slate-600 hover:text-slate-900 underline decoration-slate-300 hover:decoration-slate-600 transition-colors"
              >
                View Live Sandbox
              </a>
            </div>

            {/* Trust Signals */}
            <div className="mt-12">
              <p className="text-sm text-slate-500 mb-4">Trusted by audit teams at:</p>
              <div className="flex items-center gap-6">
                {/* Placeholder logos */}
                <div className="h-8 w-24 bg-slate-200 rounded opacity-50" />
                <div className="h-8 w-24 bg-slate-200 rounded opacity-50" />
                <div className="h-8 w-24 bg-slate-200 rounded opacity-50" />
              </div>
            </div>
          </motion.div>

          {/* Right Column - The Evidence */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "circOut" }}
            className="relative rounded-xl shadow-2xl overflow-hidden border border-slate-200 dark-dashboard-surface"
          >
            {/* Header Bar */}
            <div className="px-4 py-2 bg-black/20 border-b border-white/10">
              <p className="text-xs text-slate-400 font-medium">Live Transactions - irame.ai</p>
            </div>

            {/* Table Container */}
            <div className="p-4">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-3 px-4 text-xs text-slate-400 uppercase tracking-wider font-medium">
                      ID
                    </th>
                    <th className="text-left py-3 px-4 text-xs text-slate-400 uppercase tracking-wider font-medium">
                      Transaction
                    </th>
                    <th className="text-left py-3 px-4 text-xs text-slate-400 uppercase tracking-wider font-medium">
                      Status
                    </th>
                    <th className="text-left py-3 px-4 text-xs text-slate-400 uppercase tracking-wider font-medium">
                      Risk
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {tableData.map((row, i) => (
                    <motion.tr
                      key={row.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1, duration: 0.4, ease: "easeOut" }}
                      className="border-b border-white/5 hover:bg-white/5 transition-colors"
                    >
                      <td className="py-3 px-4 text-sm text-slate-300 font-mono">
                        {row.id}
                      </td>
                      <td className="py-3 px-4 text-sm text-slate-300">
                        {row.transaction}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${
                            row.status === "Verified"
                              ? "bg-green-500/20 text-green-400"
                              : "bg-red-500/20 text-red-400"
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-slate-400">
                        {row.risk}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Scanner Line */}
            <motion.div
              className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-core to-transparent opacity-50 pointer-events-none"
              animate={{ top: ["0%", "100%"] }}
              transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

