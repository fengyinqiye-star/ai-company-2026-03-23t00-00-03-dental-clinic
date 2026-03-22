import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

import MobileBar from '@/components/layout/MobileBar';

describe('MobileBar', () => {
  it('電話予約ボタンがある', () => {
    render(<MobileBar />);
    expect(screen.getByText('電話予約')).toBeInTheDocument();
  });

  it('WEB予約ボタンがある', () => {
    render(<MobileBar />);
    expect(screen.getByText('WEB予約')).toBeInTheDocument();
  });

  it('電話リンクが正しい', () => {
    render(<MobileBar />);
    const phoneLink = screen.getByText('電話予約').closest('a');
    expect(phoneLink).toHaveAttribute('href', 'tel:03-1234-5678');
  });

  it('WEB予約リンクが正しい', () => {
    render(<MobileBar />);
    const webLink = screen.getByText('WEB予約').closest('a');
    expect(webLink).toHaveAttribute('href', '/reservation');
  });
});
