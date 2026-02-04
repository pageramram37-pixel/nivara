import './App.css';

function App() {
  return (
    <div style={{ padding: 30 }}>
      <h1>NIVARA</h1>
      <h2>Welcome, Kaushal 👋</h2>

      <div style={{ display: "flex", gap: 20 }}>
        <div className="card">📘 Courses</div>
        <div className="card">📝 Tests</div>
        <div className="card">📊 Progress</div>
        <div className="card">💳 Upgrade</div>
      </div>
    </div>
  );
}

export default App;
