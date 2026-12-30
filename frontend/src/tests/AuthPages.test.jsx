import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { LoginPage, RegisterPage } from '../pages/AuthPages';
import { AuthProvider } from '../context/AuthProvider';

function renderPage(page) {
  return render(<MemoryRouter><AuthProvider>{page}</AuthProvider></MemoryRouter>);
}

describe('authentication forms', () => {
  it('renders login fields', () => {
    renderPage(<LoginPage />);
    expect(screen.getByText(/Welcome back/i)).toBeInTheDocument();
  });

  it('validates registration password confirmation', async () => {
    renderPage(<RegisterPage />);
    await userEvent.type(screen.getByPlaceholderText('Alex Morgan'), 'Test User');
    await userEvent.type(screen.getByPlaceholderText('you@company.com'), 'test@example.com');
    const passwords = screen.getAllByPlaceholderText(/password|characters/i);
    await userEvent.type(passwords[0], '12345678');
    await userEvent.type(passwords[1], '87654321');
    await userEvent.click(screen.getByRole('button', { name: 'Create account' }));
    expect(screen.getByText('Passwords do not match')).toBeInTheDocument();
  });
});
