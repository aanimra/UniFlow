import type { ButtonSize, ButtonVariant } from './Button';

/** A shared class contract for buttons and links styled as buttons. */
export function buttonClassNames(
  variant: ButtonVariant,
  size: ButtonSize,
  className = '',
  loading = false,
): string {
  return [
    'ui-button',
    `ui-button--${variant}`,
    `ui-button--${size}`,
    loading ? 'ui-button--loading' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');
}
