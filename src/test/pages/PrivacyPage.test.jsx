import { describe, it, expect } from 'vitest';
import React from 'react';
import { render, screen } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { CompanyDataProvider } from '../../contexts/CompanyDataContext';
import { ToastProvider } from '../../components/ToastContainer';
import PrivacyPage from '../../pages/PrivacyPage';

const renderWithProviders = (ui) =>
  render(
    <HelmetProvider>
      <ToastProvider>
        <CompanyDataProvider>{ui}</CompanyDataProvider>
      </ToastProvider>
    </HelmetProvider>
  );

describe('PrivacyPage', () => {
  it('renders the privacy policy heading and last-updated date', () => {
    renderWithProviders(<PrivacyPage />);
    expect(screen.getByRole('heading', { name: /privacy policy/i, level: 1 })).toBeInTheDocument();
    expect(screen.getByText(/last updated:/i)).toBeInTheDocument();
  });

  it('lists the third-party service providers', () => {
    renderWithProviders(<PrivacyPage />);
    expect(screen.getByRole('heading', { name: /third-party service providers/i })).toBeInTheDocument();
    expect(screen.getByText(/Neon/)).toBeInTheDocument();
    expect(screen.getByText(/ConnectTeam/)).toBeInTheDocument();
  });

  it('covers Quebec Law 25 and the GDPR forward-reference', () => {
    renderWithProviders(<PrivacyPage />);
    expect(screen.getAllByText(/Law 25/).length).toBeGreaterThan(0);
    expect(screen.getByText(/Article 17 of the GDPR/)).toBeInTheDocument();
    expect(screen.getAllByText(/Commission d/).length).toBeGreaterThan(0);
  });

  it('describes the 72-hour breach notification', () => {
    renderWithProviders(<PrivacyPage />);
    expect(screen.getByRole('heading', { name: /privacy breach notification/i })).toBeInTheDocument();
    expect(screen.getByText(/72 hours/)).toBeInTheDocument();
  });
});
