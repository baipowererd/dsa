import React, { useState, useEffect } from 'react';
import './TwoSum.css';

const TwoSum = () => {
  const defaultArray = [2, 7, 11, 15];
  const defaultTarget = 9;

  const [arrayStr, setArrayStr] = useState("2, 7, 11, 15");
  const [targetStr, setTargetStr] = useState("9");
  
  const [elements, setElements] = useState(defaultArray);
  const [target, setTarget] = useState(defaultTarget);
  
  const [iPos, setIPos] = useState(-1);
  const [jPos, setJPos] = useState(-1);
  const [result, setResult] = useState(null);
  
  const [history, setHistory] = useState([]);
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Initialize algorithmic steps
  const generateSteps = (arr, t) => {
    let steps = [];
    const numMap = {};
    
    steps.push({ ptr1: -1, ptr2: -1, codeLine: 0, desc: "Initialize HashMap to store value and its index." });
    
    for (let i = 0; i < arr.length; i++) {
      steps.push({ ptr1: i, ptr2: -1, map: {...numMap}, codeLine: 1, desc: `Step 1: Check element at index ${i}, value is ${arr[i]}` });
      
      const complement = t - arr[i];
      steps.push({ ptr1: i, ptr2: -1, map: {...numMap}, codeLine: 2, desc: `Step 2: Calculate complement = ${t} - ${arr[i]} = ${complement}` });
      
      if (numMap.hasOwnProperty(complement)) {
        steps.push({ 
          ptr1: i, 
          ptr2: numMap[complement], 
          map: {...numMap}, 
          codeLine: 3, 
          desc: `Step 3: Complement ${complement} found in HashMap at index ${numMap[complement]}! We found the solution.` 
        });
        return steps;
      }
      
      steps.push({ ptr1: i, ptr2: -1, map: {...numMap}, codeLine: 4, desc: `Step 4: Complement ${complement} not found. Add ${arr[i]} to HashMap at index ${i}.` });
      numMap[arr[i]] = i;
    }
    
    steps.push({ ptr1: -1, ptr2: -1, map: {...numMap}, codeLine: 5, desc: "No solution found." });
    return steps;
  };

  const handleApply = () => {
    try {
      const parsedArr = arrayStr.split(',').map(s => parseInt(s.trim()));
      if (parsedArr.some(isNaN)) {
        alert("Invalid array. Please ensure it's comma separated numbers.");
        return;
      }
      const parsedTarget = parseInt(targetStr);
      if (isNaN(parsedTarget)) {
        alert("Invalid target.");
        return;
      }
      
      setElements(parsedArr);
      setTarget(parsedTarget);
      const newHistory = generateSteps(parsedArr, parsedTarget);
      setHistory(newHistory);
      setStepIndex(0);
      setIsPlaying(false);
      setIPos(-1);
      setJPos(-1);
      setResult(null);
    } catch (e) {
      alert("Error parsing input");
    }
  };

  useEffect(() => {
    const newHistory = generateSteps(elements, target);
    setHistory(newHistory);
  }, []);

  useEffect(() => {
    if (history.length > 0) {
      const step = history[stepIndex];
      setIPos(step.ptr1);
      setJPos(step.ptr2);
      if (step.codeLine === 3) {
        setResult([step.ptr2, step.ptr1]);
      } else {
        setResult(null);
      }
    }
  }, [stepIndex, history]);

  useEffect(() => {
    let interval;
    if (isPlaying && stepIndex < history.length - 1) {
      interval = setInterval(() => {
        setStepIndex(prev => {
          if (prev >= history.length - 2) {
            setIsPlaying(false);
            return prev + 1;
          }
          return prev + 1;
        });
      }, 1500);
    } else if (stepIndex >= history.length - 1) {
      setIsPlaying(false);
    }
    return () => clearInterval(interval);
  }, [isPlaying, stepIndex, history]);

  return (
    <div className="two-sum-container animate-fade-in">
      
      <div className="layout-grid">
        {/* Left Column - Visualization */}
        <div className="viz-column">
          <div className="glass-panel" style={{ textAlign: "center" }}>
            <h2>Target: <span className="highlight-target">{target}</span></h2>
            
            <div className="array-display">
              {elements.map((val, idx) => {
                const isActive = idx === iPos;
                const isFound = idx === jPos || (idx === iPos && result);
                return (
                  <div 
                    key={idx} 
                    className={`array-cell ${isActive ? 'active' : ''} ${isFound ? 'found' : ''}`}
                  >
                    <div className="cell-index">{idx}</div>
                    <div className="cell-value">{val}</div>
                    {isActive && <div className="pointer ptr-i">i</div>}
                    {idx === jPos && <div className="pointer ptr-j">j</div>}
                  </div>
                );
              })}
            </div>

            <div className="desc-box">
              {history.length > 0 && history[stepIndex].desc}
            </div>

            <div className="controls">
              <button 
                className="button-secondary"
                disabled={stepIndex === 0} 
                onClick={() => setStepIndex(Math.max(0, stepIndex - 1))}
              >
                &larr; Prev
              </button>
              
              <button 
                className="button-primary"
                onClick={() => setIsPlaying(!isPlaying)}
              >
                {isPlaying ? "Pause" : stepIndex >= history.length - 1 ? "Replay" : "Play Array Walkthrough"}
              </button>
              
              <button 
                className="button-secondary"
                disabled={stepIndex >= history.length - 1} 
                onClick={() => setStepIndex(Math.min(history.length - 1, stepIndex + 1))}
              >
                Next &rarr;
              </button>
            </div>
            
          </div>
          
          <div className="glass-panel map-panel">
            <h3>HashMap Status</h3>
            <div className="map-display">
              {history[stepIndex]?.map && Object.keys(history[stepIndex].map).length > 0 ? (
                Object.entries(history[stepIndex].map).map(([val, idx]) => (
                  <div key={val} className="map-entry">
                    <span className="map-key">{val}</span>
                    <span className="map-arrow">&rarr;</span>
                    <span className="map-value">index {idx}</span>
                  </div>
                ))
              ) : (
                <div className="empty-state">Map is empty</div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column - Inputs and Code */}
        <div className="config-column">
          <div className="glass-panel config-panel">
            <h3>Configuration</h3>
            <div className="input-group">
              <label>Array Elements (comma separated)</label>
              <input 
                type="text" 
                className="input-field" 
                value={arrayStr} 
                onChange={(e) => setArrayStr(e.target.value)} 
              />
            </div>
            <div className="input-group">
              <label>Target Sum</label>
              <input 
                type="text" 
                className="input-field" 
                value={targetStr} 
                onChange={(e) => setTargetStr(e.target.value)} 
              />
            </div>
            <button className="button-primary" style={{width: '100%'}} onClick={handleApply}>
              Apply & Reset
            </button>
          </div>

          <div className="glass-panel code-panel">
            <h3>Algorithm</h3>
            <pre className="code-block">
              {`function twoSum(nums, target) {
  const map = new Map(); // `}
              <span className={history[stepIndex]?.codeLine === 0 ? "active-line" : ""}>Line 0</span>
              {`\n  \n  for (let i = 0; i < nums.length; i++) { // `}
              <span className={history[stepIndex]?.codeLine === 1 ? "active-line" : ""}>Line 1</span>
              {`\n    const complement = target - nums[i]; // `}
              <span className={history[stepIndex]?.codeLine === 2 ? "active-line" : ""}>Line 2</span>
              {`\n    \n    if (map.has(complement)) { // `}
              <span className={history[stepIndex]?.codeLine === 3 ? "active-line-success" : ""}>Line 3</span>
              {`\n      return [map.get(complement), i];\n    }\n    \n    map.set(nums[i], i); // `}
              <span className={history[stepIndex]?.codeLine === 4 ? "active-line" : ""}>Line 4</span>
              {`\n  }\n  return null; // `}
              <span className={history[stepIndex]?.codeLine === 5 ? "active-line" : ""}>Line 5</span>
              {`\n}`}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TwoSum;
