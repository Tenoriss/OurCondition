import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return (
        <div
          style={{
            minHeight: '100vh',
            padding: '28px',
            background: '#0f172a',
            color: '#f8fafc',
            fontFamily: 'system-ui, sans-serif'
          }}
        >
          <h2 style={{ color: '#facc15', margin: '0 0 12px 0' }}>Terjadi Error di Aplikasi</h2>
          <pre
            style={{
              background: '#1e293b',
              padding: '14px',
              borderRadius: '8px',
              whiteSpace: 'pre-wrap',
              fontSize: '0.85rem',
              color: '#fca5a5'
            }}
          >
            {String(this.state.error?.stack || this.state.error?.message || this.state.error)}
          </pre>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);
