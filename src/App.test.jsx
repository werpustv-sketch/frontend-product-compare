import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import App from './App';

describe('App Component', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders server input if no serverUrl in localStorage', () => {
    render(<App />);
    expect(screen.getByText(/Введите адрес сервера/i)).toBeInTheDocument();
  });

  it('saves server url to localStorage', () => {
    render(<App />);
    const input = screen.getByPlaceholderText('http://localhost:8000');
    const button = screen.getByText('Подключиться');
    
    fireEvent.change(input, { target: { value: 'http://test-server.com' } });
    fireEvent.click(button);

    expect(localStorage.getItem('serverUrl')).toBe('http://test-server.com');
  });
});