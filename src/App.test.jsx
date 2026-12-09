import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { expect, test, vi } from 'vitest';
import App from './App';

vi.mock('./components/Canvas', () => ({
  default: () => <canvas aria-label="Drawing surface" />,
}));

test('renders the game with a drawing surface and controls', async () => {
  const node = document.createElement('div');
  document.body.append(node);
  const root = createRoot(node);
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
  try {
    await act(async () => root.render(<App />));
    expect(node.querySelector('canvas')).not.toBeNull();
    expect(node.querySelectorAll('button').length).toBeGreaterThan(0);
    expect(node.textContent).not.toContain('Learn React');
  } finally {
    await act(async () => root.unmount());
    node.remove();
    vi.unstubAllGlobals();
  }
});
