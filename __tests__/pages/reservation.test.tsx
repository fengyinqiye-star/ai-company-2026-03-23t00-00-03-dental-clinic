import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

// Mock react-hook-form to avoid complex form setup
jest.mock('react-hook-form', () => ({
  useForm: () => ({
    register: jest.fn(() => ({})),
    handleSubmit: jest.fn((fn) => (e: Event) => { e?.preventDefault?.(); }),
    setValue: jest.fn(),
    watch: jest.fn(() => ''),
    formState: { errors: {} },
  }),
}));

jest.mock('@hookform/resolvers/zod', () => ({
  zodResolver: jest.fn(() => jest.fn()),
}));

import ReservationPage from '@/app/reservation/page';

describe('ReservationPage', () => {
  it('WEB予約タイトルが表示される', () => {
    render(<ReservationPage />);
    expect(screen.getByText('WEB予約')).toBeInTheDocument();
  });

  it('注意事項が表示される', () => {
    render(<ReservationPage />);
    expect(screen.getByText('ご予約について')).toBeInTheDocument();
  });

  it('電話番号リンクがある', () => {
    render(<ReservationPage />);
    expect(screen.getByText('03-1234-5678')).toBeInTheDocument();
  });
});
