import { render, screen } from '@testing-library/react';
import App from './App';

test('shows the support page', () => {
  render(<App />);
  const linkElement = screen.getByRole('heading', { name: 'WristRoad Support' });
  expect(linkElement).toBeInTheDocument();
});
