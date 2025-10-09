import { render, screen } from '@testing-library/react';
import App from './App';

test('renders FlexFit call to action', () => {
  render(<App />);
  const cta = screen.getByText(/Download the App/i);
  expect(cta).toBeInTheDocument();
});
