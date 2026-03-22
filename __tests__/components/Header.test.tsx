import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';


import Header from '@/components/layout/Header';

describe('Header', () => {
  it('クリニック名が表示される', () => {
    render(<Header />);
    expect(screen.getByText('なかむら歯科クリニック')).toBeInTheDocument();
  });

  it('ロゴがトップページへのリンクを持つ', () => {
    render(<Header />);
    const logoLink = screen.getByText('なかむら歯科クリニック').closest('a');
    expect(logoLink).toHaveAttribute('href', '/');
  });

  it('WEB予約ボタンが表示される', () => {
    render(<Header />);
    expect(screen.getByText('WEB予約')).toBeInTheDocument();
  });

  it('WEB予約ボタンが正しいリンク先を持つ', () => {
    render(<Header />);
    const ctaLink = screen.getByText('WEB予約').closest('a');
    expect(ctaLink).toHaveAttribute('href', '/reservation');
  });

  it('ナビゲーションリンクが存在する', () => {
    render(<Header />);
    expect(screen.getByText('トップ')).toBeInTheDocument();
    expect(screen.getByText('診療メニュー')).toBeInTheDocument();
    expect(screen.getByText('医院紹介')).toBeInTheDocument();
    expect(screen.getByText('設備紹介')).toBeInTheDocument();
    expect(screen.getByText('診療時間・アクセス')).toBeInTheDocument();
    expect(screen.getByText('FAQ')).toBeInTheDocument();
  });

  it('モバイルメニューボタンが存在する', () => {
    render(<Header />);
    const menuButton = screen.getByLabelText('メニューを開く');
    expect(menuButton).toBeInTheDocument();
  });

  it('モバイルメニューボタンをクリックできる', () => {
    render(<Header />);
    const menuButton = screen.getByLabelText('メニューを開く');
    fireEvent.click(menuButton);
    // MobileMenu component should receive isOpen=true (tested in integration)
  });
});
