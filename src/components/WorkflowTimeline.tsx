import { Database, Cpu, FileCheck } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    id: 1,
    title: "Connect Your Stack.",
    description: "Read-only APIs connect to SAP, Oracle, and AWS in minutes.",
    icon: Database,
    side: "left" as const,
  },
  {
    id: 2,
    title: "The Logic Engine.",
    description: "100% of transactions are tested against deterministic compliance rules.",
    icon: Cpu,
    side: "right" as const,
  },
  {
    id: 3,
    title: "Audit-Ready Evidence.",
    description: "Generate immutable artifacts for KPMG/PwC auditors instantly.",
    icon: FileCheck,
    side: "left" as const,
  },
];

export function WorkflowTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Transform scroll progress to height percentage
  const beamHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  // Calculate progress for each step (0-1 range)
  const step1Progress = useTransform(scrollYProgress, [0, 0.4], [0, 1]);
  const step2Progress = useTransform(scrollYProgress, [0.3, 0.7], [0, 1]);
  const step3Progress = useTransform(scrollYProgress, [0.6, 1], [0, 1]);

  // Transform progress to border colors for each step
  const step1BorderColor = useTransform(
    step1Progress,
    [0, 0.5, 1],
    ["rgb(241, 245, 249)", "rgba(79, 70, 229, 0.5)", "rgba(79, 70, 229, 0.5)"]
  );
  const step2BorderColor = useTransform(
    step2Progress,
    [0, 0.5, 1],
    ["rgb(241, 245, 249)", "rgba(79, 70, 229, 0.5)", "rgba(79, 70, 229, 0.5)"]
  );
  const step3BorderColor = useTransform(
    step3Progress,
    [0, 0.5, 1],
    ["rgb(241, 245, 249)", "rgba(79, 70, 229, 0.5)", "rgba(79, 70, 229, 0.5)"]
  );

  // Transform progress to box shadows for each step
  const step1BoxShadow = useTransform(
    step1Progress,
    [0, 0.5, 1],
    [
      "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
      "0 10px 15px -3px rgba(79, 70, 229, 0.1), 0 4px 6px -2px rgba(79, 70, 229, 0.05)",
      "0 10px 15px -3px rgba(79, 70, 229, 0.1), 0 4px 6px -2px rgba(79, 70, 229, 0.05)",
    ]
  );
  const step2BoxShadow = useTransform(
    step2Progress,
    [0, 0.5, 1],
    [
      "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
      "0 10px 15px -3px rgba(79, 70, 229, 0.1), 0 4px 6px -2px rgba(79, 70, 229, 0.05)",
      "0 10px 15px -3px rgba(79, 70, 229, 0.1), 0 4px 6px -2px rgba(79, 70, 229, 0.05)",
    ]
  );
  const step3BoxShadow = useTransform(
    step3Progress,
    [0, 0.5, 1],
    [
      "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
      "0 10px 15px -3px rgba(79, 70, 229, 0.1), 0 4px 6px -2px rgba(79, 70, 229, 0.05)",
      "0 10px 15px -3px rgba(79, 70, 229, 0.1), 0 4px 6px -2px rgba(79, 70, 229, 0.05)",
    ]
  );

  const borderColors = [step1BorderColor, step2BorderColor, step3BorderColor];
  const boxShadows = [step1BoxShadow, step2BoxShadow, step3BoxShadow];

  return (
    <section ref={containerRef} className="py-32 bg-white relative">
      {/* Header */}
      <div className="text-center mb-20">
        <h2 className="text-4xl font-bold tracking-tight text-slate-900">
          From Data to Determinism.
        </h2>
      </div>

      {/* Timeline Container */}
      <div className="max-w-4xl mx-auto px-6 relative">
        {/* Central Timeline Line (Gray Background) */}
        <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-slate-200 -translate-x-1/2" />

        {/* Animated Beam (Colored Line) */}
        <motion.div
          className="absolute left-1/2 top-0 w-0.5 bg-brand-core -translate-x-1/2 origin-top"
          style={{ height: beamHeight }}
        />

        {/* Steps */}
        <div className="relative space-y-32">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.id}
                className="relative flex items-center"
              >
                <div className={`flex items-center ${step.side === "left" ? "flex-row-reverse" : "flex-row"} gap-4 max-w-md ${step.side === "left" ? "mr-auto" : "ml-auto"}`} style={step.side === "left" ? { paddingRight: "calc(50% + 1rem)" } : { paddingLeft: "calc(50% + 1rem)" }}>
                  {/* Horizontal Connector */}
                  <div className="h-0.5 w-8 bg-slate-200" />

                  {/* Card */}
                  <motion.div
                    className="p-6 rounded-xl border border-slate-100 shadow-lg bg-white relative z-10"
                    style={{
                      borderColor: borderColors[index],
                      boxShadow: boxShadows[index],
                    }}
                  >
                    {/* Icon with Glowing Circle */}
                    <div className="flex items-center gap-4 mb-4">
                      <motion.div
                        className="relative"
                        animate={{
                          boxShadow: [
                            "0 0 0px rgba(79, 70, 229, 0)",
                            "0 0 20px rgba(79, 70, 229, 0.5)",
                            "0 0 0px rgba(79, 70, 229, 0)",
                          ],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        <div className="w-12 h-12 rounded-full bg-brand-core/10 flex items-center justify-center">
                          <Icon className="w-6 h-6 text-brand-core" />
                        </div>
                      </motion.div>
                      <h3 className="text-xl font-semibold text-slate-900">{step.title}</h3>
                    </div>
                    <p className="text-slate-600 ml-16">{step.description}</p>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

