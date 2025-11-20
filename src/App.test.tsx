import React from 'react';

function App() {
  return (
    <div>
      <h1>TEST - React App is Working!</h1>
      <p>If you can see this text, React is rendering correctly.</p>
      <p>Current time: {new Date().toLocaleTimeString()}</p>
      <hr />
      <h2>Login Form (Static)</h2>
      <div>
        <input type="email" placeholder="Email" />
        <br />
        <input type="password" placeholder="Password" />
        <br />
        <button>Login</button>
      </div>
    </div>
  );
}

export default App;