import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <h1>Welcome to Frontend Class in KLU</h1>
      <h2>Today's Topic: Introduction to React</h2>
      <p>Date: 29.07.25</p>
      <p>Student ID: 2400090054- Tejaswi</p>

      <div className="navigation">
        <button onClick={() => alert('Go To Page1')}>Go To Page1</button>
        <button onClick={() => alert('Go To Page2')}>Go To Page2</button>
        <button onClick={() => alert('Go To Page3')}>Go To Page3</button>
      </div>
    </div>
  );
}

export default App;