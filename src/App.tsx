import { useState } from 'react';
import './App.css';

function App() {
  const [num1, setNum1] = useState<string>('');
  const [num2, setNum2] = useState<string>('');
  const [result, setResult] = useState<number | string | null>(null);

  const calculate = (operation: string) => {
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);

    if (isNaN(n1) || isNaN(n2)) {
      setResult('Input both numbers first!');
      return;
    }

    switch (operation) {
      case '+': setResult(n1 + n2); break;
      case '-': setResult(n1 - n2); break;
      case '*': setResult(n1 * n2); break;
      case '/': 
        setResult(n2 !== 0 ? (n1 / n2).toFixed(2) : 'Division by zero is not allowed!'); 
        break;
      default: setResult(null);
    }
  }

  return (
    <div className="app-wrapper">
      <div className="calculator-card">
        <h2>Calculator</h2>
        <div className="input-group">
          <input 
            type="number" 
            value={num1} 
            onChange={(e) => setNum1(e.target.value)} 
            placeholder="Input first number here..." 
          />
          <input 
            type="number" 
            value={num2} 
            onChange={(e) => setNum2(e.target.value)} 
            placeholder="Input second number here..." 
          />
        </div>
        
        <div className="operator-grid">
          <button onClick={() => calculate('+')}>+</button>
          <button onClick={() => calculate('-')}>−</button>
          <button onClick={() => calculate('*')}>×</button>
          <button onClick={() => calculate('/')}>÷</button>
        </div>

        <div className={`result-display ${result !== null ? 'visible' : ''}`}>
          <p>Result</p>
          <div className="value">{result ?? '—'}</div>
        </div>
      </div>
    </div>
  )
}

export default App
