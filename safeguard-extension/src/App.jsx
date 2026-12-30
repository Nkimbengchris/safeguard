import { useState, useEffect } from 'react'
import './App.css'

function App() {
    const [stats, setStats] = useState({ total: 0, lastSite: 'None' });
    const [logs, setLogs] = useState([]);

    useEffect(() => {
        // Fetch data from "Zero-Cost Database" (Local Storage)
        if (chrome.storage) {
            chrome.storage.local.get(['threatLogs'], (result) => {
                const data = result.threatLogs || [];
                setLogs(data);
                setStats({
                    total: data.length,
                    lastSite: data.length > 0 ? data[data.length - 1].domain : 'None'
                });
            });
        }
    }, []);

    return (
        <div className="app-container">
            <header>
                <h1>SafeGuard AI</h1>
                <div className="status-badge">
                    <span className="dot"></span> Local log
                </div>
            </header>

            <div className="card">
                <h2>Recent flags</h2>
                <div className="big-number">{stats.total}</div>
                <p className="subtitle">Last site: {stats.lastSite}</p>
            </div>

            <div className="logs-section">
                <h3>Recent Activity</h3>
                <ul>
                    {logs.slice().reverse().slice(0, 5).map((log, index) => (
                        <li key={index} className="log-item">
                            <span className="log-domain">{log.domain}</span>
                            <span className="log-time">{new Date(log.timestamp).toLocaleTimeString()}</span>
                        </li>
                    ))}
                    {logs.length === 0 && <li className="empty-state">No flags recorded.</li>}
                </ul>
            </div>

            <footer>
                <button className="btn-secondary" onClick={() => chrome.runtime.openOptionsPage()}>Privacy & storage</button>
            </footer>
        </div>
    )
}

export default App
