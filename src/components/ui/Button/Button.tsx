import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { buttonClassNames } from './buttonStyles';
import './Button.css';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'danger';

export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  type = 'button',
  className = '',
  children,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <button
      {...props}
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={buttonClassNames(variant, size, className, loading)}
    >
      {loading && (
        <span
          className="ui-button__spinner"
          aria-hidden="true"
        />
      )}
      <span>{children}</span>
    </button>
  );
}
