import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the e-commerce management system', () => {
  render(<App />);
  expect(
    screen.getByRole('heading', { name: /e-commerce management system/i })
  ).toBeInTheDocument();
});
