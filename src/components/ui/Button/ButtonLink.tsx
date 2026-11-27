import { Link } from 'react-router-dom';
import type { LinkProps } from 'react-router-dom';
import type { ButtonSize, ButtonVariant } from './Button';
import { buttonClassNames } from './buttonStyles';
import './Button.css';

export interface ButtonLinkProps extends LinkProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

/** Use for a navigation action that should look like the shared Button. */
export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      {...props}
      className={buttonClassNames(variant, size, className)}
    >
      {children}
    </Link>
  );
}
