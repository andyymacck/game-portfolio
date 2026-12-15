import { afterEach, test, expect, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';
import { SettingsProvider } from './context/SettingsContext';

afterEach(() => vi.restoreAllMocks());

test('renders the game developer portfolio', () => {
  render(
    <SettingsProvider>
      <App />
    </SettingsProvider>
  );
  expect(screen.getByText(/Andy Mackay/i)).toBeInTheDocument();
  expect(screen.getByText(/Game Developer Portfolio/i)).toBeInTheDocument();
});

test('renders and opens the BoomerShooter featured preview', () => {
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue();
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});

  const { container } = render(
    <SettingsProvider>
      <App />
    </SettingsProvider>
  );

  expect(screen.getByRole('heading', { name: 'BoomerRPG' })).toBeInTheDocument();
  expect(screen.getByText(/BoomerRPG is a single-player arena RPG made in Unreal Engine/)).toBeInTheDocument();
  expect(screen.getByRole('img', { name: 'BoomerRPG Thumbnail' })).toHaveAttribute(
    'src',
    '/unreal/2026-12-13 16-54-00 - BoomerShooter - frame at 5m25s.jpg'
  );
  expect(container.querySelector('.boomer-shooter-card video')).toHaveAttribute(
    'src',
    '/unreal/2026-12-13 16-54-00 - BoomerShooter - Trim.mp4'
  );

  fireEvent.click(screen.getByRole('button', { name: 'Play BoomerRPG Preview' }));
  expect(container.querySelector('.boomer-shooter-card .preview-container')).toHaveClass('show-game');

  fireEvent.click(screen.getByRole('button', { name: 'Close BoomerRPG Preview' }));
  expect(container.querySelector('.boomer-shooter-card .preview-container')).not.toHaveClass('show-game');

  fireEvent.click(container.querySelector('.boomer-shooter-card summary'));
  expect(screen.getByRole('heading', { name: 'How the Quest NPC Runs the Game' })).toBeInTheDocument();
});
