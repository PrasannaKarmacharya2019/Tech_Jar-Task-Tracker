import { render, screen } from '@testing-library/react';
import App from './App';

test('renders task tracker heading', () => {
  render(<App />);
  const heading = screen.getByText(/TASK TRACKER/i);
  expect(heading).toBeInTheDocument();
});
