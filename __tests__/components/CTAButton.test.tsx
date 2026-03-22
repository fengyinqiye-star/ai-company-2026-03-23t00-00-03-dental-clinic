import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';


import CTAButton from '@/components/ui/CTAButton';

describe('CTAButton', () => {
  it('テキストが正しく描画される', () => {
    render(<CTAButton href="/reservation">WEB予約</CTAButton>);
    expect(screen.getByText('WEB予約')).toBeInTheDocument();
  });

  it('リンクが正しいhrefを持つ', () => {
    render(<CTAButton href="/reservation">WEB予約</CTAButton>);
    const link = screen.getByText('WEB予約').closest('a');
    expect(link).toHaveAttribute('href', '/reservation');
  });

  it('primaryバリアントがデフォルトで適用される', () => {
    render(<CTAButton href="/test">テスト</CTAButton>);
    const link = screen.getByText('テスト');
    expect(link.className).toContain('bg-mint-500');
  });

  it('secondaryバリアントが正しく適用される', () => {
    render(<CTAButton href="/test" variant="secondary">テスト</CTAButton>);
    const link = screen.getByText('テスト');
    expect(link.className).toContain('border-mint-500');
  });

  it('outlineバリアントが正しく適用される', () => {
    render(<CTAButton href="/test" variant="outline">テスト</CTAButton>);
    const link = screen.getByText('テスト');
    expect(link.className).toContain('border-white');
  });

  it('smサイズが正しく適用される', () => {
    render(<CTAButton href="/test" size="sm">テスト</CTAButton>);
    const link = screen.getByText('テスト');
    expect(link.className).toContain('px-4');
    expect(link.className).toContain('py-2');
  });

  it('lgサイズが正しく適用される', () => {
    render(<CTAButton href="/test" size="lg">テスト</CTAButton>);
    const link = screen.getByText('テスト');
    expect(link.className).toContain('px-8');
    expect(link.className).toContain('py-4');
  });

  it('追加のclassNameが適用される', () => {
    render(<CTAButton href="/test" className="ml-2">テスト</CTAButton>);
    const link = screen.getByText('テスト');
    expect(link.className).toContain('ml-2');
  });
});
