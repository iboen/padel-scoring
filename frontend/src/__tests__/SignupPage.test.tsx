import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import SignupPage from '../pages/SignupPage';
import ProfilePage from '../pages/ProfilePage';

jest.mock('../services/auth', () => ({
  signup: jest.fn(async () => ({
    token: 't',
    user: { id: 1, name: 'Jane', email: 'jane@example.com' },
  })),
}));

function renderWithRouter(initialEntries: string[] = ['/signup']) {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <Routes>
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('SignupPage', () => {
  it('disables submit until form is valid', () => {
    renderWithRouter();
    const submit = screen.getByRole('button', { name: /create account/i });
    expect(submit).toBeDisabled();

    fireEvent.change(screen.getByLabelText(/name/i), { target: { value: 'Jane' } });
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'jane@example.com' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'Str0ng!Pass' } });
    fireEvent.change(screen.getByLabelText('Confirm Password'), {
      target: { value: 'Str0ng!Pass' },
    });

    expect(submit).not.toBeDisabled();
  });

  it('submits and redirects to profile on success', async () => {
    renderWithRouter();

    fireEvent.change(screen.getByLabelText(/name/i), { target: { value: 'Jane' } });
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'jane@example.com' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'Str0ng!Pass' } });
    fireEvent.change(screen.getByLabelText('Confirm Password'), {
      target: { value: 'Str0ng!Pass' },
    });

    fireEvent.click(screen.getByRole('button', { name: /create account/i }));

    await waitFor(() => {
      expect(screen.getByText(/player profile/i)).toBeInTheDocument();
    });
  });
});
