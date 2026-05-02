import { render, screen } from '@testing-library/react';
import App from './App';

test('deberia renderizar el titulo de la aplicacion Sekhmet', () => {
  render(<App />);
  const titleElement = screen.getByText(/Sekhmet/i);
  expect(titleElement).toBeInTheDocument();
});