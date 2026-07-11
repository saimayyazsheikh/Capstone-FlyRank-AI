import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import SettingsForm from './SettingsForm';

describe('SettingsForm', () => {
  it('renders email and password inputs', () => {
    render(<SettingsForm />);
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/new password/i)).toBeInTheDocument();
  });

  it('shows validation errors for empty fields on submit', async () => {
    render(<SettingsForm />);
    fireEvent.click(screen.getByRole('button', { name: /save settings/i }));
    
    expect(await screen.findByText(/email is required/i)).toBeInTheDocument();
    expect(await screen.findByText(/password is required/i)).toBeInTheDocument();
  });

  it('shows validation errors for invalid email format', async () => {
    render(<SettingsForm />);
    const emailInput = screen.getByLabelText(/email address/i);
    fireEvent.change(emailInput, { target: { value: 'invalid-email' } });
    
    fireEvent.click(screen.getByRole('button', { name: /save settings/i }));
    
    expect(await screen.findByText(/please enter a valid email address/i)).toBeInTheDocument();
  });

  it('submits successfully with valid data', async () => {
    render(<SettingsForm />);
    
    fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: 'test@example.com' } });
    fireEvent.change(screen.getByLabelText(/new password/i), { target: { value: 'Password123!' } });
    
    fireEvent.click(screen.getByRole('button', { name: /save settings/i }));
    
    expect(screen.getByRole('button', { name: /saving\.\.\./i })).toBeDisabled();
    
    await waitFor(() => {
      expect(screen.getByText(/settings saved successfully!/i)).toBeInTheDocument();
    });
  });
});
