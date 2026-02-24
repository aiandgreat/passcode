import React, { useState } from "react";
import "./App.css";

// Reusable Display Component
function Display({ value }) {
  return (
    <div className="display-container">
      <div className="display-text">{value}</div>
    </div>
  );
}

// Reusable Button Component
function Button({ label, className = "", onClick }) {
  return (
    <button className={`keypad-btn ${className}`} onClick={onClick}>
      {label}
    </button>
  );
}

export default function App() {
  const [display, setDisplay] = useState("INPUT CODE");
  const [inputBuffer, setInputBuffer] = useState("");
  const [systemPin, setSystemPin] = useState("1234567890");
  const [mode, setMode] = useState("IDLE");

  const handleNumberClick = (num) => {
    const messages = ["INPUT CODE", "OPEN", "LOCKED", "INVALID CODE", "CHANGE CODE SUCCESSFUL", "CODE SHOULD BE 8 DIGITS", "ENTER NEW CODE", "ENTER CURRENT CODE"];
    const isMessage = messages.includes(display);
    
    const newBuffer = isMessage ? num : inputBuffer + num;
    setInputBuffer(newBuffer);
    setDisplay(newBuffer);
  };

  const handleEnter = () => {
    if (mode === "IDLE") {
      if (inputBuffer === systemPin) setDisplay("OPEN");
      else setDisplay("LOCKED");
    } 
    else if (mode === "VERIFY_OLD") {
      if (inputBuffer === systemPin) {
        setDisplay("ENTER NEW CODE");
        setMode("ENTER_NEW");
      } else setDisplay("INVALID CODE");
    } 
    else if (mode === "ENTER_NEW") {
      if (inputBuffer.length >= 8) {
        setSystemPin(inputBuffer);
        setDisplay("CHANGE CODE SUCCESSFUL");
        setMode("IDLE");
      } else {
        setDisplay("CODE SHOULD BE 8 DIGITS");
      }
    }
    setInputBuffer("");
  };

  const handlePinClick = () => {
    setMode("VERIFY_OLD");
    setDisplay("ENTER CURRENT CODE");
    setInputBuffer("");
  };

  const handleReset = () => {
    setMode("IDLE");
    setInputBuffer("");
    setDisplay("INPUT CODE");
  };

  return (
    <div className="container">
      <div className="keypad-card">
        <Display value={display} />
        
        <div className="grid-container">
          <Button label="7" onClick={() => handleNumberClick("7")} />
          <Button label="8" onClick={() => handleNumberClick("8")} />
          <Button label="9" onClick={() => handleNumberClick("9")} />

          <Button label="4" onClick={() => handleNumberClick("4")} />
          <Button label="5" onClick={() => handleNumberClick("5")} />
          <Button label="6" onClick={() => handleNumberClick("6")} />

          <Button label="1" onClick={() => handleNumberClick("1")} />
          <Button label="2" onClick={() => handleNumberClick("2")} />
          <Button label="3" onClick={() => handleNumberClick("3")} />

          <Button label="RESET" className="btn-reset" onClick={handleReset} />
          <Button label="0" onClick={() => handleNumberClick("0")} />
          <Button label="ENTER" className="btn-enter" onClick={handleEnter} />

          <Button label="NAME" className="btn-info" onClick={() => setDisplay("AIAN JAE GARCIA")} />
          <Button label="SUBJ" className="btn-info" onClick={() => setDisplay("CPEITEL3")} />
          <Button label="PIN" className="btn-utility" onClick={handlePinClick} />
        </div>
      </div>
    </div>
  );
}