
import React, { useState, useEffect } from 'react';
import { Moon, Sun, ChevronLeft, Menu, Download } from 'lucide-react';
import { CalculatorType } from './types';
import { CALCULATORS, ICON_MAP } from './constants';
import BasicScientific from './tools/BasicScientific';
import UnitConverter from './tools/UnitConverter';
import CurrencyConverter from './tools/CurrencyConverter';
import AgeCalculator from './tools/AgeCalculator';
import BMICalculator from './tools/BMICalculator';
import EMICalculator from './tools/EMICalculator';
import PercentageCalculator from './tools/PercentageCalculator';
import DateTimeCalculator from './tools/DateTimeCalculator';
import GPACalculator from './tools/GPACalculator';

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeTool, setActiveTool] = useState<CalculatorType | null>(null);
  const [showInstallTip, setShowInstallTip] = useState(true);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const renderTool = () => {
    switch (activeTool) {
      case 'basic': return <BasicScientific type="basic" />;
      case 'scientific': return <BasicScientific type="scientific" />;
      case 'unit': return <UnitConverter />;
      case 'currency': return <CurrencyConverter />;
      case 'age': return <AgeCalculator />;
      case 'bmi': return <BMICalculator />;
      case 'emi': return <EMICalculator />;
      case 'percentage': return <PercentageCalculator />;
      case 'datetime': return <DateTimeCalculator />;
      case 'gpa': return <GPACalculator />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col max-w-md mx-auto relative overflow-hidden bg-white dark:bg-slate-950 shadow-2xl">
      {/* Header */}
      <header className="px-6 py-4 flex items-center justify-between sticky top-0 z-20 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          {activeTool ? (
            <button 
              onClick={() => setActiveTool(null)}
              className="p-2 -ml-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors rgb-animate"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          ) : (
            <div className="bg-indigo-600 p-2 rounded-lg text-white rgb-animate">
              <Menu className="w-5 h-5" />
            </div>
          )}
          <h1 className="text-xl font-bold tracking-tight">
            {activeTool ? CALCULATORS.find(c => c.id === activeTool)?.name : 'OmniCalc Pro'}
          </h1>
        </div>
        <button 
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors rgb-animate"
        >
          {isDarkMode ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col p-4 overflow-y-auto">
        {!activeTool ? (
          <>
            {showInstallTip && (
              <div className="mb-4 bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800 p-4 rounded-2xl flex items-start gap-3 relative rgb-animate">
                <div className="bg-indigo-600 p-2 rounded-xl text-white">
                  <Download className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-indigo-900 dark:text-indigo-100">ইন্সটল করুন APK এর মতো</h4>
                  <p className="text-[10px] text-indigo-700 dark:text-indigo-300">ব্রাউজার মেনু থেকে "Add to Home Screen" দিন। এটি ফোনের অ্যাপ হিসেবে কাজ করবে।</p>
                </div>
                <button 
                  onClick={() => setShowInstallTip(false)}
                  className="absolute top-2 right-2 text-indigo-400"
                >
                  <ChevronLeft className="w-4 h-4 rotate-90" />
                </button>
              </div>
            )}
            
            <div className="grid grid-cols-2 gap-4">
              {CALCULATORS.map((calc) => {
                const Icon = ICON_MAP[calc.icon];
                return (
                  <button
                    key={calc.id}
                    onClick={() => setActiveTool(calc.id)}
                    className="flex flex-col items-center justify-center p-6 bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 group rgb-animate"
                  >
                    <div className={`${calc.color} text-white p-4 rounded-2xl mb-3 shadow-lg group-hover:shadow-xl transition-shadow`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="font-semibold text-sm mb-1">{calc.name}</span>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 text-center leading-tight">
                      {calc.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col">
             {renderTool()}
          </div>
        )}
      </main>

      {/* Footer / Decorative */}
      {!activeTool && (
        <footer className="p-6 text-center">
          <p className="text-xs text-slate-400">Advanced All-in-One Suite v1.1.0</p>
        </footer>
      )}
    </div>
  );
};

export default App;
