import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import './Button.css';

function Content({ children, icon, external }) {
  const Icon = external ? ArrowUpRight : ArrowRight;
  return (
    <>
      <span className="btn__label">{children}</span>
      {icon ? <Icon className="btn__icon" size={16} aria-hidden="true" /> : null}
      {external ? <span className="visually-hidden"> (opens in a new tab)</span> : null}
    </>
  );
}

export function Button({ children, variant = 'primary', icon = true, type = 'button', className = '', ...rest }) {
  return (
    <button type={type} className={`btn btn--${variant} ${className}`.trim()} {...rest}>
      <Content icon={icon}>{children}</Content>
    </button>
  );
}

export function ButtonLink({
  children,
  to,
  href,
  external = false,
  variant = 'primary',
  icon = true,
  className = '',
  ...rest
}) {
  const classes = `btn btn--${variant} ${className}`.trim();

  if (href) {
    return (
      <a
        className={classes}
        href={href}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        <Content icon={icon} external={external}>
          {children}
        </Content>
      </a>
    );
  }

  return (
    <Link className={classes} to={to} {...rest}>
      <Content icon={icon}>{children}</Content>
    </Link>
  );
}
