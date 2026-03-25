import React from 'react';
import TwoSum from './components/TwoSum';

function App() {
  return (
    <div className="app-container">
      <header className="header">
        <h1>Algorithm Visualizer</h1>
        <p>A beautifully crafted interactive visualization of foundational data structures and algorithms. Gain intuition through immersive step-by-step playback.</p>
      </header>

      <main>
        {/* We can make this a tabbed interface later, for now just show TwoSum */}
        <TwoSum />
      </main>
    </div>
  );
}

export default App;
