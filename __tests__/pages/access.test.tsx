import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

import AccessPage from '@/app/access/page';

describe('AccessPage', () => {
  it('診療時間・アクセスタイトルが表示される', () => {
    render(<AccessPage />);
    expect(screen.getByText('診療時間・アクセス')).toBeInTheDocument();
  });

  it('医院情報が表示される', () => {
    render(<AccessPage />);
    expect(screen.getByText('医院情報')).toBeInTheDocument();
  });

  it('住所が表示される', () => {
    render(<AccessPage />);
    expect(screen.getByText(/東京都渋谷区神宮前/)).toBeInTheDocument();
  });

  it('電話番号が表示される', () => {
    render(<AccessPage />);
    expect(screen.getByText('03-1234-5678')).toBeInTheDocument();
  });

  it('最寄り駅が表示される', () => {
    render(<AccessPage />);
    expect(screen.getByText(/JR山手線/)).toBeInTheDocument();
  });

  it('駐車場情報が表示される', () => {
    render(<AccessPage />);
    expect(screen.getByText(/専用駐車場/)).toBeInTheDocument();
  });

  it('Google Mapが描画される', () => {
    const { container } = render(<AccessPage />);
    const iframe = container.querySelector('iframe');
    expect(iframe).toBeInTheDocument();
  });
});
