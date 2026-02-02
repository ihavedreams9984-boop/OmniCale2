
import React, { useState } from 'react';
import { Delete, RotateCcw } from 'lucide-react';

interface Props {
  type: 'basic' | 'scientific';
}

const BasicScientific: React.FC<Props> = ({ type }) => {
  const [display, setDisplay] = useState('0');
  const [expression, setExpression] = useState('');
  const [lastResult, setLastResult] = useState<string | null>(null);

  const handleInput = (val: string) => {
    if (lastResult !== null) {
      if (['+', '-', '*', '/', '^'].includes(val)) {
        setExpression(lastResult + ' ' + val + ' ');
        setDisplay(val);
      } else {
        setExpression(val);
        setDisplay(val);
      }
      setLastResult(null);
      return;
    }

    if (display === '0' && !['+', '-', '*', '/', '.', '^', ')'].includes(val)) {
      setDisplay(val);
      setExpression(val);
    } else {
      setDisplay(display + val);
      setExpression(expression + val);
    }
  };

  const handleFunction = (fn: string) => {
    let newExpr = expression;
    switch (fn) {
      case 'sin': newExpr += 'sin('; break;
      case 'cos': newExpr += 'cos('; break;
      case 'tan': newExpr += 'tan('; break;
      case 'log': newExpr += 'log('; break;
      case 'ln': newExpr += 'ln('; break;
      case 'sqrt': newExpr += 'sqrt('; break;
      case 'pi': newExpr += 'π'; break;
      case 'e': newExpr += 'e'; break;
      case 'fact': newExpr += '!'; break;
    }
    setExpression(newExpr);
    setDisplay(newExpr);
  };

  const clear = () => {
    setDisplay('0');
    setExpression('');
    setLastResult(null);
  };

  const backspace = () => {
    if (expression.length > 0) {
      const newExpr = expression.slice(0, -1);
      setExpression(newExpr);
      setDisplay(newExpr || '0');
    }
  };

  const calculate = () => {
    try {
      let sanitized = expression
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/π/g, 'Math.PI')
        .replace(/e/g, 'Math.E')
        .replace(/sin\(/g, 'Math.sin(')
        .replace(/cos\(/g, 'Math.cos(')
        .replace(/tan\(/g, 'Math.tan(')
        .replace(/log\(/g, 'Math.log10(')
        .replace(/ln\(/g, 'Math.log(')
        .replace(/sqrt\(/g, 'Math.sqrt(');
      
      // eslint-disable-next-line no-eval
      const result = eval(sanitized);
      const formatted = Number(result).toLocaleString(undefined, { maximumFractionDigits: 8 });
      setDisplay(formatted);
      setLastResult(String(result));
    } catch (e) {
      setDisplay('Error');
    }
  };

  const buttons = type === 'basic' ? [
    ['C', 'DEL', '%', '÷'],
    ['7', '8', '9', '×'],
    ['4', '5', '6', '-'],
    ['1', '2', '3', '+'],
    ['0', '.', '=', '']
  ] : [
    ['sin', 'cos', 'tan', 'C'],
    ['log', 'ln', 'sqrt', 'DEL'],
    ['(', ')', '^', '÷'],
    ['7', '8', '9', '×'],
    ['4', '5', '6', '-'],
    ['1', '2', '3', '+'],
    ['π', '0', '.', '=']
  ];

  return (
    <div className="flex flex-col flex-1 h-full">
      <div className="flex-1 flex flex-col justify-end p-6 mb-4 bg-slate-100 dark:bg-slate-900 rounded-3xl">
        <div className="text-right text-slate-500 text-sm overflow-x-auto whitespace-nowrap mb-2 min-h-[1.5rem]">
          {expression}
        </div>
        <div className="text-right text-4xl font-bold overflow-x-auto whitespace-nowrap">
          {display}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {buttons.flat().map((btn, i) => {
          if (!btn) return <div key={i} />;
          
          let bgColor = 'bg-slate-200 dark:bg-slate-800';
          let textColor = 'text-slate-900 dark:text-slate-100';
          
          if (['÷', '×', '-', '+', '=', '^'].includes(btn)) {
            bgColor = 'bg-indigo-500';
            textColor = 'text-white';
          } else if (['C', 'DEL'].includes(btn)) {
            bgColor = 'bg-rose-500';
            textColor = 'text-white';
          } else if (['sin', 'cos', 'tan', 'log', 'ln', 'sqrt', '(', ')', '%', 'π'].includes(btn)) {
            bgColor = 'bg-slate-300 dark:bg-slate-700';
          }

          const isDouble = btn === '0' && type === 'basic';

          return (
            <button
              key={i}
              onClick={() => {
                if (btn === 'C') clear();
                else if (btn === 'DEL') backspace();
                else if (btn === '=') calculate();
                else if (['sin', 'cos', 'tan', 'log', 'ln', 'sqrt', 'π'].includes(btn)) handleFunction(btn);
                else handleInput(btn === '÷' ? '/' : btn === '×' ? '*' : btn);
              }}
              className={`
                ${bgColor} ${textColor} 
                ${isDouble ? 'col-span-2' : 'col-span-1'}
                h-14 sm:h-16 rounded-2xl font-semibold text-lg
                active:scale-95 transition-transform flex items-center justify-center
                rgb-animate
              `}
            >
              {btn === 'DEL' ? <Delete className="w-5 h-5" /> : btn}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default BasicScientific;
