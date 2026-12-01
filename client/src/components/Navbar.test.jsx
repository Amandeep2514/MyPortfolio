import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, test, expect, vi } from 'vitest';
import Navbar from './Navbar';
import { AuthContext } from '../context/AuthContext.jsx';

describe('Navbar component', () => {
  test('renders main navigation links', () => {
    render(
      <AuthContext.Provider value={{ user: null, logout: vi.fn() }}>
        <BrowserRouter>
          <Navbar />
        </BrowserRouter>
      </AuthContext.Provider>
    );

    expect(screen.getByText(/projects/i)).toBeInTheDocument();
    expect(screen.getByText(/education/i)).toBeInTheDocument();
    expect(screen.getByText(/contact/i)).toBeInTheDocument();
  });
});

// CI/CD feature branch verification
