import { test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';
import { SettingsProvider } from './context/SettingsContext';

test('renders the game developer portfolio', () => {
  render(
    <SettingsProvider>
      <App />
    </SettingsProvider>
  );
  expect(screen.getByText(/Andy Mackay/i)).toBeInTheDocument();
  expect(screen.getByText(/Game Developer Portfolio/i)).toBeInTheDocument();
});
