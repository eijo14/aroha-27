import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import './TextLink.css';

export function TextLink({ children, to, href, external = false, className = '', ...rest }) {
  const classes = `text-link ${className}`.trim();
  const Icon = external ? ArrowUpRight : ArrowRight;
  const content = (
    <>
      <span>{children}</span>
      <Icon className="text-link__icon" size={16} aria-hidden="true" />
      {external ? <span className="visually-hidden"> (opens in a new tab)</span> : null}
    </>
  );

  if (href) {
    return (
      <a
        className={classes}
        href={href}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <Link className={classes} to={to} {...rest}>
      {content}
    </Link>
  );
}
