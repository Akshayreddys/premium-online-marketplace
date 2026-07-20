import { Component } from "react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Error caught by boundary:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-container" role="alert">
          <h2>Oops! Something went wrong</h2>
          <p>We encountered an unexpected error. Please refresh the page.</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="primary-button"
          >
            Refresh Page
          </button>
          {import.meta.env.DEV && (
            <details style={{ marginTop: "1rem", textAlign: "left" }}>
              <summary>Error details (development only)</summary>
              <pre style={{ overflow: "auto", fontSize: "0.85rem" }}>
                {this.state.error?.toString()}
              </pre>
            </details>
          )}
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
