import React, { useState } from 'react';
import './App.css';

function App() {
  const [display, setDisplay] = useState('0');
  const [expression, setExpression] = useState('');
  const [history, setHistory] = useState([]);

  const handleNumberClick = (num) => {
    if (display === '0' || display === 'Error') {
      setDisplay(num);
    } else {
      setDisplay(display + num);
    }
    setExpression(expression + num);
  };

  const handleOperatorClick = (op) => {
    if (display !== 'Error') {
      setExpression(expression + ` ${op} `);
      setDisplay('0');
    }
  };

  const handleDecimalClick = () => {
    if (!display.includes('.')) {
      setDisplay(display + '.');
      setExpression(expression + '.');
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setExpression('');
  };

  const handleBackspace = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
      setExpression(expression.slice(0, -1));
    } else {
      setDisplay('0');
      setExpression(expression.slice(0, -1));
    }
  };

  const handleEquals = () => {
    try {
      const result = eval(expression.replace(/ /g, ''));
      setDisplay(result.toString());
      const calc = `${expression} = ${result}`;
      setHistory([...history, calc]);
      setExpression(result.toString());
    } catch (error) {
      setDisplay('Error');
      setExpression('');
    }
  };

  const clearHistory = () => {
    setHistory([]);
  };

  return (
    <div className="calculator-app">
      <div className="calculator">
        <div className="display">{display}</div>
        <div className="expression">{expression}</div>
        <div className="buttons">
          <button onClick={handleClear} className="clear">C</button>
          <button onClick={handleBackspace} className="backspace">←</button>
          <button onClick={() => handleOperatorClick('/')} className="operator">/</button>
          <button onClick={() => handleOperatorClick('*')} className="operator">*</button>

          <button onClick={() => handleNumberClick('7')}>7</button>
          <button onClick={() => handleNumberClick('8')}>8</button>
          <button onClick={() => handleNumberClick('9')}>9</button>
          <button onClick={() => handleOperatorClick('-')} className="operator">-</button>

          <button onClick={() => handleNumberClick('4')}>4</button>
          <button onClick={() => handleNumberClick('5')}>5</button>
          <button onClick={() => handleNumberClick('6')}>6</button>
          <button onClick={() => handleOperatorClick('+')} className="operator">+</button>

          <button onClick={() => handleNumberClick('1')}>1</button>
          <button onClick={() => handleNumberClick('2')}>2</button>
          <button onClick={() => handleNumberClick('3')}>3</button>
          <button onClick={handleEquals} className="equals">=</button>

          <button onClick={() => handleNumberClick('0')} className="zero">0</button>
          <button onClick={handleDecimalClick}>.</button>
        </div>
      </div>
      <div className="history-panel">
        <h3>History</h3>
        <ul>
          {history.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
        <button onClick={clearHistory} className="clear-history">Clear History</button>
      </div>
    </div>
  );
}

export default App;