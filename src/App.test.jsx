import { render, screen } from '@testing-library/react';

test('renders the navbar and get started step', async () => {
  // Navbar binds react-modal to #root when it is imported
  document.body.innerHTML = '<div id="root"></div>';
  const { default: App } = await import('./App');
  render(<App />, { container: document.getElementById('root') });
  expect(screen.getByAltText('Smart Christmas')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /about/i })).toBeInTheDocument();
});
