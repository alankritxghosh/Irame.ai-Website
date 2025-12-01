import { Calculator, TrendingUp, Clock, DollarSign } from 'lucide-react';
import { useState } from 'react';

interface ROICalculatorProps {
  onDemoClick: () => void;
}

export function ROICalculator({ onDemoClick }: ROICalculatorProps) {
  const [teamSize, setTeamSize] = useState(5);
  const [cycleTime, setCycleTime] = useState(6);
  const [annualAudits, setAnnualAudits] = useState(4);

  // Calculations
  const currentHours = teamSize * cycleTime * 40 * annualAudits; // 40 hours per week
  const savedHours = Math.round(currentHours * 0.75); // 75% reduction
  const costPerHour = 75; // Average audit professional hourly rate
  const annualSavings = savedHours * costPerHour;
  const weeksSaved = Math.round((savedHours / 40) / teamSize);

  return (
    <section className="py-20 lg:py-32 bg-gradient-to-br from-[#0A1628] via-[#0D1F35] to-[#0A1628]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600/20 rounded-full mb-6">
            <Calculator className="w-8 h-8 text-blue-400" />
          </div>
          <h2 className="text-4xl lg:text-5xl text-white mb-6">
            Calculate your audit transformation
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            See how much time and money your organization can save with iRAME
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Input Section */}
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
            <h3 className="text-2xl text-white mb-8">Your Current Situation</h3>
            
            <div className="space-y-6">
              {/* Team Size */}
              <div>
                <label className="flex items-center justify-between text-gray-300 mb-3">
                  <span>Audit Team Size</span>
                  <span className="text-2xl text-white">{teamSize}</span>
                </label>
                <input
                  type="range"
                  min="2"
                  max="50"
                  value={teamSize}
                  onChange={(e) => setTeamSize(parseInt(e.target.value))}
                  className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>2</span>
                  <span>50</span>
                </div>
              </div>

              {/* Cycle Time */}
              <div>
                <label className="flex items-center justify-between text-gray-300 mb-3">
                  <span>Average Audit Cycle (weeks)</span>
                  <span className="text-2xl text-white">{cycleTime}</span>
                </label>
                <input
                  type="range"
                  min="1"
                  max="16"
                  value={cycleTime}
                  onChange={(e) => setCycleTime(parseInt(e.target.value))}
                  className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>1</span>
                  <span>16</span>
                </div>
              </div>

              {/* Annual Audits */}
              <div>
                <label className="flex items-center justify-between text-gray-300 mb-3">
                  <span>Annual Audits</span>
                  <span className="text-2xl text-white">{annualAudits}</span>
                </label>
                <input
                  type="range"
                  min="1"
                  max="12"
                  value={annualAudits}
                  onChange={(e) => setAnnualAudits(parseInt(e.target.value))}
                  className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>1</span>
                  <span>12</span>
                </div>
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="space-y-6">
            {/* Hours Saved */}
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 shadow-2xl">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-blue-200">Hours Saved Annually</p>
                  <p className="text-4xl text-white">
                    {savedHours.toLocaleString()}
                  </p>
                </div>
              </div>
              <p className="text-blue-100">
                That's <span className="text-white">{weeksSaved} weeks</span> of productivity gained back
              </p>
            </div>

            {/* Cost Reduction */}
            <div className="bg-gradient-to-br from-green-600 to-emerald-700 rounded-2xl p-8 shadow-2xl">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-green-200">Annual Cost Savings</p>
                  <p className="text-4xl text-white">
                    ${annualSavings.toLocaleString()}
                  </p>
                </div>
              </div>
              <p className="text-green-100">
                Based on ${costPerHour}/hour average audit professional rate
              </p>
            </div>

            {/* Coverage Improvement */}
            <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-2xl p-8 shadow-2xl">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-purple-200">Coverage Improvement</p>
                  <p className="text-4xl text-white">100%</p>
                </div>
              </div>
              <p className="text-purple-100">
                Test entire populations, not samples
              </p>
            </div>

            {/* CTA */}
            <button
              onClick={onDemoClick}
              className="w-full px-8 py-4 bg-white text-[#0A1628] rounded-lg hover:bg-gray-100 transition-all duration-300 hover:shadow-2xl text-lg"
            >
              Get Custom ROI Analysis
            </button>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-12 text-center">
          <p className="text-gray-400 text-sm">
            * Calculations based on industry averages. Actual savings may vary based on your specific situation.
          </p>
        </div>
      </div>
    </section>
  );
}
