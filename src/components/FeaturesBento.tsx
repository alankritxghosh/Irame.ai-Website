import { Shield, AlertTriangle, Code2, Database } from "lucide-react";
import { motion } from "framer-motion";

interface BentoCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

function BentoCard({ children, className = "", delay = 0 }: BentoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={`bg-white rounded-xl border border-slate-200 p-8 transition-all duration-300 hover:border-brand-core/30 hover:shadow-xl ${className}`}
    >
      {children}
    </motion.div>
  );
}

const alertData = [
  { id: 1, text: "Unusual access pattern detected", severity: "high" },
  { id: 2, text: "Failed authentication attempt", severity: "medium" },
  { id: 3, text: "Permission escalation detected", severity: "high" },
  { id: 4, text: "Data export threshold exceeded", severity: "medium" },
];

export function FeaturesBento() {
  return (
    <section className="py-24 bg-slate-50">
      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold tracking-tight text-slate-900 mb-4">
          Complete Audit Visibility.
        </h2>
        <p className="text-lg text-slate-500 max-w-2xl mx-auto">
          No more sampling. Monitor 100% of your data.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto px-6">
        
        {/* Large Cell - The Logic Engine (Spans 2 cols) */}
        <BentoCard className="md:col-span-2" delay={0}>
          <div className="flex items-start gap-3 mb-4">
            <Code2 className="w-6 h-6 text-brand-core flex-shrink-0" />
            <div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">
                The Logic Engine.
              </h3>
              <p className="text-slate-600">
                Deterministic testing logic that auditors can inspect.
              </p>
            </div>
          </div>
          {/* Mock Code Block */}
          <div className="bg-slate-900 rounded-lg p-4 mt-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <pre className="text-xs text-slate-300 font-mono">
              <code>
                {`function validateTransaction(tx) {
  const rules = auditRules.get();
  return rules.every(rule => 
    rule.test(tx) === true
  );
}`}
              </code>
            </pre>
          </div>
        </BentoCard>

        {/* Tall Cell - Real-Time Anomalies (Spans 2 rows) */}
        <BentoCard className="md:row-span-2" delay={0.1}>
          <div className="flex items-start gap-3 mb-6">
            <AlertTriangle className="w-6 h-6 text-red-500 flex-shrink-0" />
            <div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">
                Real-Time Anomalies.
              </h3>
            </div>
          </div>
          <div className="space-y-3">
            {alertData.map((alert, index) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="flex items-start gap-3 p-3 bg-red-50 border border-red-200 rounded-lg"
              >
                <AlertTriangle
                  className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                    alert.severity === "high" ? "text-red-600" : "text-red-400"
                  }`}
                />
                <p className="text-sm text-slate-700">{alert.text}</p>
              </motion.div>
            ))}
            {/* Animated floating top card */}
            <motion.div
              className="flex items-start gap-3 p-3 bg-red-50 border border-red-200 rounded-lg"
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0 text-red-600" />
              <p className="text-sm text-slate-700">Critical: Unauthorized access attempt</p>
            </motion.div>
          </div>
        </BentoCard>

        {/* Small Cell - Immutable Logs */}
        <BentoCard delay={0.2}>
          <div className="flex flex-col items-center text-center">
            <motion.div
              animate={{
                boxShadow: [
                  "0 0 0px rgba(16, 185, 129, 0)",
                  "0 0 20px rgba(16, 185, 129, 0.5)",
                  "0 0 0px rgba(16, 185, 129, 0)",
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="mb-4"
            >
              <Shield className="w-12 h-12 text-green-500" />
            </motion.div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">
              Immutable Logs.
            </h3>
            <p className="text-sm text-slate-600">
              Tamper-proof audit trail for every transaction.
            </p>
          </div>
        </BentoCard>

        {/* Small Cell - ERP Integrations */}
        <BentoCard delay={0.3}>
          <div>
            <Database className="w-6 h-6 text-brand-core mb-4" />
            <h3 className="text-xl font-semibold text-slate-900 mb-4">
              ERP Integrations.
            </h3>
            <div className="flex items-center gap-4 justify-center">
              {/* Placeholder logos in grayscale */}
              <div className="h-8 w-16 bg-slate-300 rounded opacity-60 grayscale" />
              <div className="h-8 w-16 bg-slate-300 rounded opacity-60 grayscale" />
              <div className="h-8 w-16 bg-slate-300 rounded opacity-60 grayscale" />
            </div>
            <p className="text-xs text-slate-500 mt-4 text-center">
              SAP • Oracle • NetSuite
            </p>
          </div>
        </BentoCard>
      </div>
    </section>
  );
}

