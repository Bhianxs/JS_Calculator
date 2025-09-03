import { useState } from 'react'
import './App.css'



function App() {
  const [display, setDisplay] = useState('0');
  
  
  const handleEqual = () => {
    const numbers = display.split(/\+\-|--|\/\-|\*\-|[+\-*/]/).map(n => parseFloat(n));
    const operators = display.match(/\+\-|--|\/\-|\*\-|[+\-*/]/g); // Get all operators

    if (!operators || numbers.length <= 1) return;

    let result = numbers[0];

    for (let i = 0; i < operators.length; i++) {
      const nextNum = numbers[i + 1];
      switch (operators[i]) {
        case '+':
          result += nextNum;
          break;
        case '-':
          result -= nextNum;
          break;
        case '*':
          result *= nextNum;
          break;
        case '/':
          result /= nextNum;
          break;
        case '+-':
          result -= nextNum;
          break;
        case '--':
          result += nextNum;
          break;
        case '*-':
          result *= -nextNum;
          break;
        case '/-':
          result /= -nextNum;
          break;
        default:
          break;
      }
    }

    setDisplay(String(result));

  };

  const handleDecimal = () => {
    const lastNum = display.split(/[\+\-\*\/]/).pop(); // gets current number
    if (lastNum.includes('.')) return

    setDisplay(prev => prev + '.');
  } 

  return ( 
    <div>
      <h1 id="title">JAVASCRIPT CALCULATOR</h1>
      <div id="main">

        <input 
          id="display" 
          value={display} 
          readOnly 
          style={{fontSize: '20px'}}
        />

        <div id="container">

          <button 
            id="clear" 
            onClick={() => setDisplay('0')}
          >
            A/C
          </button>

          <button 
            id="divide" 
            className="operator" 
            onClick={() => setDisplay(prev => {
              let lastIndex = prev[prev.length - 1];
              let secondLast = prev[prev.length - 2];

              if (/[+\-/*]/.test(lastIndex) && /[+\-/*]/.test(secondLast) ) {
                return prev.slice(0, -2) + '/'
              } 
              else if (/[+\-/*]/.test(lastIndex) && /[\d+]/.test(secondLast)) {
                return prev.slice(0, -1) + '/'
              } 
              else {
                return prev + '/'
              }

              })}
          >
            /
          </button>

          <button 
            id="multiply" 
            className="operator" 
            onClick={() => setDisplay(prev => {
              let lastIndex = prev[prev.length - 1];
              let secondLast = prev[prev.length - 2];

              if (/[+\-/*]/.test(lastIndex) && /[+\-/*]/.test(secondLast) ) {
                return prev.slice(0, -2) + '*'
              } 
              else if (/[+\-/*]/.test(lastIndex) && /[\d+]/.test(secondLast)) {
                return prev.slice(0, -1) + '*'
              } 
              else {
                return prev + '*'
              }
              })}
          >
            x
          </button>

          <button id="seven" onClick={() => setDisplay(prev => (prev === '0' ? '7' : prev + '7'))}>7</button>
          <button id="eight" onClick={() => setDisplay(prev => (prev === '0' ? '8' : prev + '8'))}>8</button>
          <button id="nine" onClick={() => setDisplay(prev => (prev === '0' ? '9' : prev + '9'))}>9</button>

          <button
            id="subtract"
            className="operator"
            onClick={() => setDisplay(prev => (/\d+[+\-/*]?$/.test(prev) ? prev + '-' : prev))}
          >
            -
          </button>
         
          <button id="four" onClick={() => setDisplay(prev => (prev === '0' ? '4' : prev + '4'))}>4</button>
          <button id="five" onClick={() => setDisplay(prev => (prev === '0' ? '5' : prev + '5'))}>5</button>
          <button id="six" onClick={() => setDisplay(prev => (prev === '0' ? '6' : prev + '6'))}>6</button>

          <button 
            id="add" 
            className="operator" 
            onClick={() => setDisplay(prev => {
              let lastIndex = prev[prev.length - 1];
              let secondLast = prev[prev.length - 2];

              if (/[+\-/*]/.test(lastIndex) && /[+\-/*]/.test(secondLast) ) {
                return prev.slice(0, -2) + '+'
              } 
              else if (/[+\-/*]/.test(lastIndex) && /[\d+]/.test(secondLast)) {
                return prev.slice(0, -1) + '+'
              } 
              else {
                return prev + '+'
              }
              })}
          >
            +
          </button>

          <button id="one" onClick={() => setDisplay(prev => (prev === '0' ? '1' : prev + '1'))}>1</button>
          <button id="two" onClick={() => setDisplay(prev => (prev === '0' ? '2' : prev + '2'))}>2</button>
          <button id="three" onClick={() => setDisplay(prev => (prev === '0' ? '3' : prev + '3'))}>3</button>

          <button 
            id="equals" 
            onClick={handleEqual}
          >
            =
          </button>

          <button 
            id="zero" 
            onClick={() => setDisplay(prev => (prev !== '0' ? prev + '0' : prev))}
          >
            0
          </button>

          <button 
            id="decimal" 
            onClick={handleDecimal}
          >
            .
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
