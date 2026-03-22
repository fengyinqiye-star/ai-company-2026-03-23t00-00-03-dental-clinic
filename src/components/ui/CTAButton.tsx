import Link from 'next/link';
import { ReactNode } from 'react';

type CTAButtonProps = {
  children: ReactNode;
  href: string;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
};

const variantStyles = {
  primary:
    'bg-mint-500 text-white hover:bg-mint-600 shadow-md hover:shadow-lg',
  secondary:
    'bg-white text-mint-600 border-2 border-mint-500 hover:bg-mint-50',
  outline:
    'bg-transparent text-white border-2 border-white hover:bg-white/10',
};

const sizeStyles = {
  sm: 'px-4 py-2 text-sm min-h-[36px]',
  md: 'px-6 py-3 text-base min-h-[44px]',
  lg: 'px-8 py-4 text-lg min-h-[52px]',
};

export default function CTAButton({
  children,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
}: CTAButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-button font-medium transition-all duration-200 hover:scale-105 ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
    >
      {children}
    </Link>
  );
}
