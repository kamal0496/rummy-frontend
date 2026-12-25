import { Component } from 'react';

export default class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error, info) {
    console.error('UI crashed:', error, info.componentStack);
  }

  render() {
    if (!this.state.failed) return this.props.children;

    return (
      <div className="app-main">
        <div className="card empty-state">
          <h1>Something went wrong</h1>
          <p className="muted">Your scores are safe on the server. Reload to continue.</p>
          <button type="button" className="button" onClick={() => window.location.assign('/')}>
            Back to games
          </button>
        </div>
      </div>
    );
  }
}