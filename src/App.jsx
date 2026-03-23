import { useState } from 'react';
import './index.css';

function App() {
  const [currentValue, setCurrentValue] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);

  const calculate = (a, b, op) => {
    const num1 = parseFloat(a);
    const num2 = parseFloat(b);
    if (isNaN(num1) || isNaN(num2)) return '';
    
    let result = '';
    switch (op) {
      case '+': result = num1 + num2; break;
      case '-': result = num1 - num2; break;
      case '×': result = num1 * num2; break;
      case '÷':
        if (num2 === 0) return 'Error';
        result = num1 / num2;
        break;
      default: return b;
    }
    
    // Convert to string and handle floating point precision issues
    return String(Math.round(result * 100000000) / 100000000);
  };

  const handleNumClick = (numStr) => {
    if (waitingForNewValue) {
      setCurrentValue(numStr);
      setWaitingForNewValue(false);
    } else {
      setCurrentValue(currentValue === '0' ? numStr : currentValue + numStr);
    }
  };

  const handleOperatorClick = (op) => {
    if (currentValue === 'Error') {
      setCurrentValue('0');
      setPreviousValue(null);
      setOperator(null);
      return;
    }

    if (operator && !waitingForNewValue) {
      const result = calculate(previousValue, currentValue, operator);
      setCurrentValue(result);
      setPreviousValue(result);
    } else {
      setPreviousValue(currentValue);
    }
    
    setOperator(op);
    setWaitingForNewValue(true);
  };

  const handleEqual = () => {
    if (!operator || !previousValue) return;
    
    const result = calculate(previousValue, currentValue, operator);
    setCurrentValue(result);
    setPreviousValue(null);
    setOperator(null);
    setWaitingForNewValue(true);
  };

  const handleClear = () => {
    setCurrentValue('0');
    setPreviousValue(null);
    setOperator(null);
    setWaitingForNewValue(false);
  };

  const handleDecimal = () => {
    if (waitingForNewValue) {
      setCurrentValue('0.');
      setWaitingForNewValue(false);
      return;
    }
    if (!currentValue.includes('.')) {
      setCurrentValue(currentValue + '.');
    }
  };

  const handleToggleSign = () => {
    setCurrentValue(String(parseFloat(currentValue) * -1));
  };

  const handlePercent = () => {
    setCurrentValue(String(parseFloat(currentValue) / 100));
  };

  // Format large numbers with commas
  const formatDisplay = (val) => {
    if (val === 'Error') return val;
    if (val.length > 12) {
       return parseFloat(val).toExponential(4);
    }
    // Only format integers to preserve decimal typing
    const [intPart, decPart] = val.toString().split('.');
    const formattedInt = new Intl.NumberFormat('en-US').format(intPart);
    if (decPart !== undefined) {
      return `${formattedInt}.${decPart}`;
    }
    return formattedInt;
  };

  return (
    <div className="calculator-wrapper">
      <div className="display-container">
        <div className="previous-operand">
          {previousValue && operator ? `${formatDisplay(previousValue)} ${operator}` : ''}
        </div>
        <div className="current-operand">
          {formatDisplay(currentValue)}
        </div>
      </div>

      <div className="keypad">
        <button className="btn-action" onClick={handleClear}>C</button>
        <button className="btn-action" onClick={handleToggleSign}>±</button>
        <button className="btn-action" onClick={handlePercent}>%</button>
        <button className="btn-operator" onClick={() => handleOperatorClick('÷')}>÷</button>

        <button onClick={() => handleNumClick('7')}>7</button>
        <button onClick={() => handleNumClick('8')}>8</button>
        <button onClick={() => handleNumClick('9')}>9</button>
        <button className="btn-operator" onClick={() => handleOperatorClick('×')}>×</button>

        <button onClick={() => handleNumClick('4')}>4</button>
        <button onClick={() => handleNumClick('5')}>5</button>
        <button onClick={() => handleNumClick('6')}>6</button>
        <button className="btn-operator" onClick={() => handleOperatorClick('-')}>-</button>

        <button onClick={() => handleNumClick('1')}>1</button>
        <button onClick={() => handleNumClick('2')}>2</button>
        <button onClick={() => handleNumClick('3')}>3</button>
        <button className="btn-operator" onClick={() => handleOperatorClick('+')}>+</button>

        <button className="btn-zero" onClick={() => handleNumClick('0')}>0</button>
        <button onClick={handleDecimal}>.</button>
        <button className="btn-equals" onClick={handleEqual}>=</button>
      </div>
    </div>
  );
}

export default App;
