'use client';

import { Component, type ReactNode } from 'react';

/** Keeps a failing decorative layer (e.g. WebGL) from taking the page down. */
export default class ErrorBoundary extends Component<{ children: ReactNode; fallback?: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(err: unknown) { console.warn('[horizon] decorative layer disabled:', err); }
  render() { return this.state.failed ? this.props.fallback ?? null : this.props.children; }
}
