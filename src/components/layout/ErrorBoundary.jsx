import { Component } from 'react';
import { Button, ButtonLink } from '../ui/Button.jsx';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="container route-error">
          <h1 className="route-error__title">This section slipped out of the pattern.</h1>
          <p className="route-error__text">
            The page could not finish loading. Reload to try again, or head back to the events.
          </p>
          <div className="route-error__actions">
            <Button onClick={() => window.location.reload()}>Reload page</Button>
            <ButtonLink to="/events" variant="secondary">
              Explore events
            </ButtonLink>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
