import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the Indonesian travel and destination home page', () => {
  render(<App />);
  expect(screen.getByText(/Rekomendasi Destinasi/i)).toBeInTheDocument();
});
