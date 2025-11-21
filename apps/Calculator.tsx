import React, { useState } from 'react';

export const CalculatorApp: React.FC = () => {
  const [display, setDisplay] = useState('0');
  const [firstOperand, setFirstOperand] = useState<number | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [waitingForSecondOperand, setWaitingForSecondOperand] = useState(false);

  const inputDigit = (digit: string) => {
    if (waitingForSecondOperand) {
      setDisplay(digit);
      setWaitingForSecondOperand(false);
    } else {
      setDisplay(display === '0' ? digit : display + digit);
    }
  };

  const inputDot = () => {
    if (!display.includes('.')) {
      setDisplay(display + '.');
      setWaitingForSecondOperand(false);
    }
  };

  const clear = () => {
    setDisplay('0');
    setFirstOperand(null);
    setOperator(null);
    setWaitingForSecondOperand(false);
  };

  const performOperation = (nextOperator: string) => {
    const inputValue = parseFloat(display);

    if (firstOperand === null) {
      setFirstOperand(inputValue);
    } else if (operator) {
      const result = calculate(firstOperand, inputValue, operator);
      setDisplay(String(result));
      setFirstOperand(result);
    }

    setWaitingForSecondOperand(true);
    setOperator(nextOperator);
  };

  const calculate = (first: number, second: number, op: string) => {
    switch (op) {
      case '+': return first + second;
      case '-': return first - second;
      case '*': return first * second;
      case '/': return first / second;
      default: return second;
    }
  };

  const Button = ({ text, onClick, color = 'bg-tui-gray', className = '' }: { text: string, onClick: () => void, color?: string, className?: string }) => (
    <button
      onClick={onClick}
      className={`${color} ${className} text-black font-bold shadow-[2px_2px_0px_0px_rgba(0,0,0,0.5)] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none border border-gray-400`}
    >
      {text}
    </button>
  );

  return (
    <div className="flex flex-col h-full w-full bg-tui-bg p-1 select-none">
      <div className="bg-tui-blue text-white font-mono text-right p-2 text-xl mb-3 border-2 border-black shadow-inner">
        {display}
      </div>
      <div className="grid grid-cols-4 gap-2 flex-1">
        <Button text="C" onClick={clear} color="bg-tui-red text-white" />
        <Button text="/" onClick={() => performOperation('/')} />
        <Button text="*" onClick={() => performOperation('*')} />
        <Button text="-" onClick={() => performOperation('-')} />
        
        <Button text="7" onClick={() => inputDigit('7')} />
        <Button text="8" onClick={() => inputDigit('8')} />
        <Button text="9" onClick={() => inputDigit('9')} />
        <Button text="+" onClick={() => performOperation('+')} />
        
        <Button text="4" onClick={() => inputDigit('4')} />
        <Button text="5" onClick={() => inputDigit('5')} />
        <Button text="6" onClick={() => inputDigit('6')} />
        <Button text="=" onClick={() => performOperation('=')} color="bg-tui-green row-span-2" />
        
        <Button text="1" onClick={() => inputDigit('1')} />
        <Button text="2" onClick={() => inputDigit('2')} />
        <Button text="3" onClick={() => inputDigit('3')} />
        
        <Button text="0" onClick={() => inputDigit('0')} className="col-span-2" />
        <Button text="." onClick={inputDot} />
      </div>
    </div>
  );
};