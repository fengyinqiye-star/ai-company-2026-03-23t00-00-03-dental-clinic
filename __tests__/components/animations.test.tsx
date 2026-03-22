import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

import FadeIn from '@/components/animation/FadeIn';
import SlideIn from '@/components/animation/SlideIn';
import StaggerContainer, { staggerItemVariants } from '@/components/animation/StaggerContainer';

describe('FadeIn', () => {
  it('子要素を描画する', () => {
    render(<FadeIn>テストコンテンツ</FadeIn>);
    expect(screen.getByText('テストコンテンツ')).toBeInTheDocument();
  });

  it('classNameが適用される', () => {
    render(<FadeIn className="test-class">内容</FadeIn>);
    expect(screen.getByText('内容').closest('div')).toHaveClass('test-class');
  });

  it('方向指定でも描画される (down)', () => {
    render(<FadeIn direction="down">下方向</FadeIn>);
    expect(screen.getByText('下方向')).toBeInTheDocument();
  });

  it('方向指定でも描画される (left)', () => {
    render(<FadeIn direction="left">左方向</FadeIn>);
    expect(screen.getByText('左方向')).toBeInTheDocument();
  });

  it('方向指定でも描画される (right)', () => {
    render(<FadeIn direction="right">右方向</FadeIn>);
    expect(screen.getByText('右方向')).toBeInTheDocument();
  });

  it('方向指定でも描画される (none)', () => {
    render(<FadeIn direction="none">なし</FadeIn>);
    expect(screen.getByText('なし')).toBeInTheDocument();
  });
});

describe('SlideIn', () => {
  it('子要素を描画する', () => {
    render(<SlideIn>スライドコンテンツ</SlideIn>);
    expect(screen.getByText('スライドコンテンツ')).toBeInTheDocument();
  });

  it('classNameが適用される', () => {
    render(<SlideIn className="slide-class">内容</SlideIn>);
    expect(screen.getByText('内容').closest('div')).toHaveClass('slide-class');
  });

  it('右方向でも描画される', () => {
    render(<SlideIn direction="right">右方向</SlideIn>);
    expect(screen.getByText('右方向')).toBeInTheDocument();
  });
});

describe('StaggerContainer', () => {
  it('子要素を描画する', () => {
    render(<StaggerContainer>子要素</StaggerContainer>);
    expect(screen.getByText('子要素')).toBeInTheDocument();
  });

  it('classNameが適用される', () => {
    render(<StaggerContainer className="stagger-class">内容</StaggerContainer>);
    expect(screen.getByText('内容').closest('div')).toHaveClass('stagger-class');
  });

  it('staggerItemVariantsがエクスポートされている', () => {
    expect(staggerItemVariants).toBeDefined();
    expect(staggerItemVariants.hidden).toEqual({ opacity: 0, y: 30 });
    expect(staggerItemVariants.visible).toBeDefined();
  });
});
