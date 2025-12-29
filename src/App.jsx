import { useState } from "react";
import "./index.css";

function Calculator() {
  const [number, setNumber] = useState(0)
  const addNumber = (num) => {  number != 0 ? setNumber(prev=>prev+num) : setNumber(num)  }

const addOperator = (operator) => {
  const last = number.toString().charAt(number.toString().length - 1);
  if (["+", "-", "*", "/"].includes(last)) {
    setNumber(number.toString().slice(0, -1) + operator)
    return
  }
  setNumber(prev => prev + operator);
};


  return (
    <div className="calculator-container">
      <h1 className="calculator-title">UseState Calculator</h1>
      <div className="calculator">
        <div className="display">{number}</div>
        <div className="increment-buttons">
<button
  className="increment"
  onClick={
    ["+", "-", "*", "/"].some(op => String(number).includes(op))
      ? null
      : () => setNumber(prev => String(Number(prev) + 1))
  }
>
  +1
</button>
          <button className="decrement" onClick={["+", "-", "*", "/"].includes(number.toString().charAt(number.toString().length - 1)) ? null : ()=>setNumber(prev=>Number(prev)-1)}>-1</button>
        </div>
        <div className="buttons">
          <button onClick={()=>addNumber("1")}>1</button>
          <button onClick={()=>addNumber("2")}>2</button>
          <button onClick={()=>addNumber("3")}>3</button>
          <button className="operator" onClick={()=>addOperator("+")}>+</button>
          <button onClick={()=>addNumber("4")}>4</button>
          <button onClick={()=>addNumber("5")}>5</button>
          <button onClick={()=>addNumber("6")}>6</button>
          <button className="operator" onClick={()=>addOperator("-")}>-</button>
          <button onClick={()=>addNumber("7")}>7</button>
          <button onClick={()=>addNumber("8")}>8</button>
          <button onClick={()=>addNumber("9")}>9</button>
          <button className="operator" onClick={()=>addOperator("*")}>×</button>
          <button onClick={()=>addNumber("0")}>0</button>
          <button>,</button>
          <button className="equals" onClick={()=>setNumber(eval(number))}>=</button>
          <button className="operator" onClick={()=>addOperator("/")}>÷</button>
          <button className="clear" onClick={()=>setNumber(0)}>C</button>
        </div>
      </div>
      <div className="technologies-used">
        <p>
          <strong>Technologies used:</strong> React, JSX, CSS Modules, JavaScript (useState, events
          handling)
        </p>
      </div>
    </div>
  );
}

export default Calculator;
