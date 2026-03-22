import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

import FormField from '@/components/form/FormField';

describe('FormField', () => {
  it('ラベルが表示される', () => {
    render(
      <FormField label="お名前" name="name">
        <input id="name" />
      </FormField>
    );
    expect(screen.getByText('お名前')).toBeInTheDocument();
  });

  it('必須マークが表示される', () => {
    render(
      <FormField label="お名前" name="name" required>
        <input id="name" />
      </FormField>
    );
    expect(screen.getByText('*')).toBeInTheDocument();
  });

  it('必須マークが非表示の場合', () => {
    const { container } = render(
      <FormField label="メール" name="email">
        <input id="email" />
      </FormField>
    );
    expect(container.querySelector('.text-red-500')).toBeNull();
  });

  it('エラーメッセージが表示される', () => {
    render(
      <FormField label="お名前" name="name" error="お名前を入力してください">
        <input id="name" />
      </FormField>
    );
    expect(screen.getByText('お名前を入力してください')).toBeInTheDocument();
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  it('エラーがない場合はエラーメッセージ非表示', () => {
    const { container } = render(
      <FormField label="お名前" name="name">
        <input id="name" />
      </FormField>
    );
    expect(container.querySelector('[role="alert"]')).toBeNull();
  });

  it('childrenが描画される', () => {
    render(
      <FormField label="テスト" name="test">
        <input id="test" data-testid="child-input" />
      </FormField>
    );
    expect(screen.getByTestId('child-input')).toBeInTheDocument();
  });

  it('ラベルのfor属性がname属性と一致する', () => {
    render(
      <FormField label="お名前" name="name">
        <input id="name" />
      </FormField>
    );
    const label = screen.getByText('お名前').closest('label');
    expect(label).toHaveAttribute('for', 'name');
  });
});
