import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';


import Footer from '@/components/layout/Footer';

describe('Footer', () => {
  it('クリニック名が表示される', () => {
    render(<Footer />);
    expect(screen.getByText('なかむら歯科クリニック')).toBeInTheDocument();
  });

  it('電話番号リンクが存在する', () => {
    render(<Footer />);
    const phoneLink = screen.getByText('03-1234-5678');
    expect(phoneLink.closest('a')).toHaveAttribute('href', 'tel:03-1234-5678');
  });

  it('Instagramリンクが存在する', () => {
    render(<Footer />);
    const igLink = screen.getByText('Instagram').closest('a');
    expect(igLink).toHaveAttribute('href', 'https://www.instagram.com/nakamura_dental/');
    expect(igLink).toHaveAttribute('target', '_blank');
    expect(igLink).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('コピーライトが表示される', () => {
    render(<Footer />);
    expect(screen.getByText(/2026/)).toBeInTheDocument();
    expect(screen.getByText(/All rights reserved/)).toBeInTheDocument();
  });

  it('ページ一覧にナビゲーションリンクが存在する', () => {
    render(<Footer />);
    const links = screen.getAllByRole('link');
    const hrefs = links.map((l) => l.getAttribute('href'));
    expect(hrefs).toContain('/');
    expect(hrefs).toContain('/services');
    expect(hrefs).toContain('/about');
    expect(hrefs).toContain('/equipment');
    expect(hrefs).toContain('/access');
    expect(hrefs).toContain('/faq');
    expect(hrefs).toContain('/reservation');
  });

  it('診療時間セクションが表示される', () => {
    render(<Footer />);
    expect(screen.getByText('診療時間')).toBeInTheDocument();
  });

  it('WEB予約セクションが表示される', () => {
    render(<Footer />);
    expect(screen.getByText('WEB予約はこちら')).toBeInTheDocument();
  });
});
