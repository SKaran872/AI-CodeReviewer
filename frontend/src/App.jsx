import { useState } from 'react';
import Editor from '@monaco-editor/react';
import { Play, Code2, Zap, Clock, Database, CheckCircle2, AlertTriangle, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

const DEFAULT_CODE = `#include <iostream>
#include <vector>

using namespace std;

// Inefficient function to find duplicates
void findDuplicates(vector<int>& arr) {
    for (int i = 0; i < arr.size(); i++) {
        for (int j = i + 1; j < arr.size(); j++) {
            if (arr[i] == arr[j]) {
                cout << "Duplicate: " << arr[i] << endl;
            }
        }
    }
}

int main() {
    vector<int> data = {1, 2, 3, 4, 2, 5, 1};
    findDuplicates(data);
    return 0;
}
`;

function App() {
  const [code, setCode] = useState(DEFAULT_CODE);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    setError('');
    
    try {
      const response = await fetch('http://localhost:3001/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code })
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(errorData?.error || 'Analysis failed. Make sure backend is running and API key is set.');
      }
      
      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header glass-panel">
        <div className="logo">
          <Zap className="logo-icon" size={28} />
          <h1>O(1)ptimize</h1>
        </div>
        <div className="tagline">C++ Complexity Analyzer</div>
      </header>

      <main className="main-content">
        <div className="editor-section glass-panel">
          <div className="section-header">
            <Code2 size={20} className="text-primary" />
            <h2>C++ Source Code</h2>
            <button 
              className="button-primary run-button" 
              onClick={handleAnalyze}
              disabled={isAnalyzing}
            >
              {isAnalyzing ? <Loader2 size={18} className="spin" /> : <Play size={18} />}
              {isAnalyzing ? 'Analyzing...' : 'Analyze Complexity'}
            </button>
          </div>
          <div className="editor-wrapper">
            <Editor
              height="100%"
              defaultLanguage="cpp"
              theme="vs-dark"
              value={code}
              onChange={(value) => setCode(value)}
              options={{
                minimap: { enabled: false },
                fontSize: 14,
                padding: { top: 16 },
                scrollBeyondLastLine: false,
                fontFamily: "'JetBrains Mono', 'Fira Code', monospace"
              }}
            />
          </div>
        </div>

        <div className="results-section">
          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }} 
              animate={{ opacity: 1, y: 0 }} 
              className="error-message glass-panel"
            >
              <AlertTriangle size={20} />
              <p>{error}</p>
            </motion.div>
          )}

          {!result && !isAnalyzing && !error && (
            <div className="empty-state glass-panel">
              <div className="pulse-circle">
                <Zap size={48} className="text-primary" />
              </div>
              <h3>Ready to Analyze</h3>
              <p>Paste your C++ snippet and hit analyze to instantly find bottlenecks and get optimized code.</p>
            </div>
          )}

          {isAnalyzing && (
            <div className="analyzing-state glass-panel">
              <Loader2 size={48} className="spin text-primary" />
              <h3>AI is processing your code...</h3>
              <p>Calculating Big-O complexities and finding optimizations.</p>
            </div>
          )}

          <AnimatePresence>
            {result && !isAnalyzing && (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="results-content"
              >
                <div className="metrics-grid">
                  <div className="metric-card glass-panel">
                    <div className="metric-icon time">
                      <Clock size={24} />
                    </div>
                    <div className="metric-info">
                      <h4>Time Complexity</h4>
                      <div className="metric-value">{result.timeComplexity}</div>
                    </div>
                  </div>
                  
                  <div className="metric-card glass-panel">
                    <div className="metric-icon space">
                      <Database size={24} />
                    </div>
                    <div className="metric-info">
                      <h4>Space Complexity</h4>
                      <div className="metric-value">{result.spaceComplexity}</div>
                    </div>
                  </div>
                </div>

                <div className="inefficiencies-card glass-panel">
                  <h3 className="card-title">
                    <AlertTriangle size={20} className="text-warning" />
                    Identified Inefficiencies
                  </h3>
                  <ul className="issue-list">
                    {result.inefficiencies.map((issue, idx) => (
                      <motion.li 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        key={idx}
                      >
                        <div className="issue-bullet"></div>
                        {issue}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div className="optimized-code-card glass-panel">
                  <div className="card-title-row">
                    <h3 className="card-title">
                      <CheckCircle2 size={20} className="text-success" />
                      Optimized Solution
                    </h3>
                  </div>
                  <div className="editor-wrapper optimized-wrapper">
                    <Editor
                      height="400px"
                      defaultLanguage="cpp"
                      theme="vs-dark"
                      value={result.optimizedCode}
                      options={{
                        readOnly: true,
                        minimap: { enabled: false },
                        fontSize: 14,
                        scrollBeyondLastLine: false,
                        padding: { top: 16 }
                      }}
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

export default App;
