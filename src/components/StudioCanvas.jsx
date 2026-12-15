import React, { Component, Suspense, lazy, useEffect, useState } from 'react';
import { StudioFallback } from './HeroSceneFallback.jsx';

const StudioScene = lazy(() => import('./HeroScene3D.jsx'));

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl')
    );
  } catch {
    return false;
  }
}

/**
 * Decorative 3D layer for the landing page.
 * It is lazy loaded, ignores pointers and is hidden from assistive tech;
 * every word of the page lives in real HTML above it.
 */
export function StudioCanvas({ active }) {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const webgl = supportsWebGL();
    setEnabled(webgl && !motion.matches);
  }, []);

  if (!enabled) return <StudioFallback />;

  return (
    <WebGLErrorBoundary fallback={<StudioFallback />}>
      <Suspense fallback={<StudioFallback />}>
        <StudioScene active={active} />
      </Suspense>
    </WebGLErrorBoundary>
  );
}
