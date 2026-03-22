import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

import HomePage from '@/app/page';
import NotFound from '@/app/not-found';
import ReservationThanksPage from '@/app/reservation/thanks/page';

describe('HomePage', () => {
  it('描画される', () => {
    const { container } = render(<HomePage />);
    expect(container).toBeInTheDocument();
  });

  it('ヒーローセクションを含む', () => {
    render(<HomePage />);
    expect(screen.getByText(/あなたの笑顔を/)).toBeInTheDocument();
  });

  it('診療案内セクションを含む', () => {
    render(<HomePage />);
    expect(screen.getByText('診療案内')).toBeInTheDocument();
  });

  it('3つのこだわりセクションを含む', () => {
    render(<HomePage />);
    expect(screen.getByText('3つのこだわり')).toBeInTheDocument();
  });

  it('CTAバナーを含む', () => {
    render(<HomePage />);
    expect(screen.getByText('初めての方もお気軽にどうぞ')).toBeInTheDocument();
  });
});

describe('NotFound', () => {
  it('404が表示される', () => {
    render(<NotFound />);
    expect(screen.getByText('404')).toBeInTheDocument();
  });

  it('説明文が表示される', () => {
    render(<NotFound />);
    expect(screen.getByText('ページが見つかりません')).toBeInTheDocument();
  });

  it('トップページリンクがある', () => {
    render(<NotFound />);
    const link = screen.getByText('トップページに戻る').closest('a');
    expect(link).toHaveAttribute('href', '/');
  });
});

describe('ReservationThanksPage', () => {
  it('完了メッセージが表示される', () => {
    render(<ReservationThanksPage />);
    expect(screen.getByText('ご予約を受け付けました')).toBeInTheDocument();
  });

  it('注意事項が表示される', () => {
    render(<ReservationThanksPage />);
    expect(screen.getByText(/WEB予約は仮予約です/)).toBeInTheDocument();
  });

  it('トップページリンクがある', () => {
    render(<ReservationThanksPage />);
    const link = screen.getByText('トップページに戻る').closest('a');
    expect(link).toHaveAttribute('href', '/');
  });
});
