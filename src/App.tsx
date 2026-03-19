/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Sun, Moon, Delete, Divide, X, Minus, Plus, Equal, ChevronRight, ChevronLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isScientific, setIsScientific] = useState(false);
  const [lastResult, setLastResult] = useState<number | null>(null);

  // Toggle theme
  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  // Handle number clicks
  const handleNumber = (num: string) => {
    if (display === '0' || lastResult !== null) {
      setDisplay(num);
      setLastResult(null);
    } else {
      setDisplay(display + num);
    }
  };

  // Handle operator clicks
  const handleOperator = (op: string) => {
    setEquation(display + ' ' + op + ' ');
    setDisplay('0');
    setLastResult(null);
  };

  // Handle scientific unary functions
  const handleUnary = (fn: string) => {
    const val = parseFloat(display);
    let result: number;

    switch (fn) {
      case 'sin': result = Math.sin(val); break;
      case 'cos': result = Math.cos(val); break;
      case 'tan': result = Math.tan(val); break;
      case 'log': result = Math.log10(val); break;
      case 'ln': result = Math.log(val); break;
      case 'sqrt': result = Math.sqrt(val); break;
      case 'sq': result = Math.pow(val, 2); break;
      case 'inv': result = 1 / val; break;
      default: return;
    }

    const formattedResult = Number.isInteger(result) ? result.toString() : parseFloat(result.toFixed(8)).toString();
    setDisplay(formattedResult);
    setLastResult(result);
  };

  // Handle constants
  const handleConstant = (c: string) => {
    if (c === 'π') setDisplay(Math.PI.toString());
    if (c === 'e') setDisplay(Math.E.toString());
    setLastResult(null);
  };

  // Handle reset
  const handleReset = () => {
    setDisplay('0');
    setEquation('');
    setLastResult(null);
  };

  // Handle calculation
  const handleCalculate = () => {
    if (!equation) return;

    const fullEquation = equation + display;
    try {
      // Replace symbols with JS operators
      const jsEquation = fullEquation
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/\^/g, '**');
      
      const result = new Function(`return ${jsEquation}`)();
      
      // Format result
      const formattedResult = Number.isInteger(result) ? result.toString() : parseFloat(result.toFixed(8)).toString();
      
      setDisplay(formattedResult);
      setEquation('');
      setLastResult(result);
    } catch (error) {
      setDisplay('Error');
      setEquation('');
    }
  };

  // Handle backspace
  const handleBackspace = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
    }
  };

  const Button = ({ 
    children, 
    onClick, 
    className = "", 
    variant = "default",
    size = "normal"
  }: { 
    children: React.ReactNode, 
    onClick: () => void, 
    className?: string,
    variant?: 'default' | 'operator' | 'action' | 'equal' | 'scientific',
    size?: 'normal' | 'small'
  }) => {
    const baseStyles = `rounded-2xl font-medium transition-all duration-200 flex items-center justify-center active:scale-95 shadow-sm ${size === 'small' ? 'h-12 text-sm' : 'h-16 text-xl'}`;
    
    const variants = {
      default: isDarkMode 
        ? "bg-zinc-800 text-zinc-100 hover:bg-zinc-700" 
        : "bg-white text-zinc-900 hover:bg-zinc-50 border border-zinc-100",
      operator: isDarkMode
        ? "bg-indigo-900/40 text-indigo-300 hover:bg-indigo-900/60"
        : "bg-indigo-50 text-indigo-600 hover:bg-indigo-100",
      action: isDarkMode
        ? "bg-zinc-700 text-zinc-300 hover:bg-zinc-600"
        : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200",
      scientific: isDarkMode
        ? "bg-zinc-800/50 text-indigo-400 hover:bg-zinc-700"
        : "bg-zinc-50 text-indigo-500 hover:bg-zinc-100 border border-zinc-100",
      equal: "bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-200 dark:shadow-none"
    };

    return (
      <button 
        onClick={onClick}
        className={`${baseStyles} ${variants[variant]} ${className}`}
      >
        {children}
      </button>
    );
  };

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 transition-colors duration-500 ${isDarkMode ? 'bg-zinc-950' : 'bg-zinc-50'}`}>
      <motion.div 
        layout
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`w-full transition-all duration-500 rounded-[2.5rem] p-6 shadow-2xl ${isScientific ? 'max-w-2xl' : 'max-w-md'} ${isDarkMode ? 'bg-zinc-900 border border-zinc-800' : 'bg-white border border-zinc-100'}`}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
            <h1 className={`text-sm font-semibold tracking-widest uppercase ${isDarkMode ? 'text-zinc-500' : 'text-zinc-400'}`}>
              Calculatrice
            </h1>
            <button 
              onClick={() => setIsScientific(!isScientific)}
              className={`text-[10px] px-2 py-1 rounded-full font-bold uppercase tracking-tighter transition-all ${isScientific ? 'bg-indigo-600 text-white' : isDarkMode ? 'bg-zinc-800 text-zinc-500' : 'bg-zinc-100 text-zinc-400'}`}
            >
              Scientifique
            </button>
          </div>
          <button 
            onClick={toggleTheme}
            className={`p-2 rounded-xl transition-all duration-300 ${isDarkMode ? 'bg-zinc-800 text-yellow-400 hover:bg-zinc-700' : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'}`}
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        {/* Display */}
        <div className="mb-8 text-right overflow-hidden">
          <div className={`h-6 text-sm mb-1 transition-colors ${isDarkMode ? 'text-zinc-500' : 'text-zinc-400'}`}>
            {equation}
          </div>
          <motion.div 
            key={display}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            className={`font-light tracking-tight truncate ${isScientific ? 'text-6xl' : 'text-5xl'} ${isDarkMode ? 'text-white' : 'text-zinc-900'}`}
          >
            {display}
          </motion.div>
        </div>

        <div className="flex gap-4">
          {/* Scientific Panel */}
          <AnimatePresence>
            {isScientific && (
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="grid grid-cols-2 gap-3 w-40 shrink-0"
              >
                <Button size="small" variant="scientific" onClick={() => handleUnary('sin')}>sin</Button>
                <Button size="small" variant="scientific" onClick={() => handleUnary('cos')}>cos</Button>
                <Button size="small" variant="scientific" onClick={() => handleUnary('tan')}>tan</Button>
                <Button size="small" variant="scientific" onClick={() => handleUnary('log')}>log</Button>
                <Button size="small" variant="scientific" onClick={() => handleUnary('ln')}>ln</Button>
                <Button size="small" variant="scientific" onClick={() => handleUnary('sqrt')}>√</Button>
                <Button size="small" variant="scientific" onClick={() => handleUnary('sq')}>x²</Button>
                <Button size="small" variant="scientific" onClick={() => handleOperator('^')}>xʸ</Button>
                <Button size="small" variant="scientific" onClick={() => handleConstant('π')}>π</Button>
                <Button size="small" variant="scientific" onClick={() => handleConstant('e')}>e</Button>
                <Button size="small" variant="scientific" onClick={() => handleUnary('inv')}>1/x</Button>
                <Button size="small" variant="scientific" onClick={() => handleNumber('(')}>(</Button>
                <Button size="small" variant="scientific" onClick={() => handleNumber(')')}>)</Button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Main Keypad */}
          <div className="grid grid-cols-4 gap-3 flex-1">
            {/* Row 1 */}
            <Button onClick={handleReset} variant="action" className="text-red-500 dark:text-red-400">C</Button>
            <Button onClick={handleBackspace} variant="action"><Delete size={20} /></Button>
            <Button onClick={() => handleOperator('%')} variant="operator">%</Button>
            <Button onClick={() => handleOperator('÷')} variant="operator"><Divide size={20} /></Button>

            {/* Row 2 */}
            <Button onClick={() => handleNumber('7')}>7</Button>
            <Button onClick={() => handleNumber('8')}>8</Button>
            <Button onClick={() => handleNumber('9')}>9</Button>
            <Button onClick={() => handleOperator('×')} variant="operator"><X size={20} /></Button>

            {/* Row 3 */}
            <Button onClick={() => handleNumber('4')}>4</Button>
            <Button onClick={() => handleNumber('5')}>5</Button>
            <Button onClick={() => handleNumber('6')}>6</Button>
            <Button onClick={() => handleOperator('-')} variant="operator"><Minus size={20} /></Button>

            {/* Row 4 */}
            <Button onClick={() => handleNumber('1')}>1</Button>
            <Button onClick={() => handleNumber('2')}>2</Button>
            <Button onClick={() => handleNumber('3')}>3</Button>
            <Button onClick={() => handleOperator('+')} variant="operator"><Plus size={20} /></Button>

            {/* Row 5 */}
            <Button onClick={() => handleNumber('0')} className="col-span-2">0</Button>
            <Button onClick={() => handleNumber('.')}>.</Button>
            <Button onClick={handleCalculate} variant="equal"><Equal size={24} /></Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
