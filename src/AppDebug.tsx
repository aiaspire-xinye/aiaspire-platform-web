import React from 'react';

function AppDebug() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>AI Aspire Platform - Debug Mode</h1>
      <p>If you can see this, React is working!</p>

      <div style={{ marginTop: '20px' }}>
        <h2>Test Links:</h2>
        <ul>
          <li><a href="/login">Go to Login Page (won't work in debug mode)</a></li>
          <li><a href="/test.html">Test HTML page</a></li>
        </ul>
      </div>

      <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#f0f0f0' }}>
        <h3>System Status:</h3>
        <p>React: ✅ Working</p>
        <p>Backend API: http://localhost:8002</p>
        <p>Frontend: http://localhost:5173</p>
      </div>

      <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#ffe0e0' }}>
        <h3>To restore normal app:</h3>
        <p>Edit src/main.tsx and change "AppDebug" back to "App"</p>
      </div>
    </div>
  );
}

export default AppDebug;