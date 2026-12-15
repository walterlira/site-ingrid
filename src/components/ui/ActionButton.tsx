import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { PointerIcon } from './PointerIcon';

type ButtonVariant = 'gold' | 'dark' | 'outline';

interface BaseProps {
  variant?: ButtonVariant;
  showPointer?: boolean;
  children: ReactNode;
  className?: string;
}

type ActionButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ActionButtonAsLink = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type ActionButtonProps = ActionButtonAsButton | ActionButtonAsLink;

const variantStyles: Record<ButtonVariant, string> = {
  gold:
    'bg-[var(--accent-gold)] text-[#23190f] hover:bg-[var(--accent-gold-bright)] shadow-[0_10px_24px_-10px_rgba(184,149,69,0.65)]',
  dark:
    'bg-[#221911] text-[var(--text-light)] hover:bg-[#322519] shadow-[0_12px_26px_-12px_rgba(18,12,6,0.65)]',
  outline:
    'border border-[#251d15]/60 bg-transparent text-[var(--text-dark)] hover:border-[#251d15] hover:bg-[#251d15]/5',
};

const baseStyles =
  'inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3 text-[13px] font-semibold tracking-[0.01em] transition-all duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--accent-gold)] cursor-pointer';

export function ActionButton(props: ActionButtonProps) {
  const { variant = 'gold', showPointer = true, children, className = '' } = props;
  const composedClassName = `${baseStyles} ${variantStyles[variant]} ${className}`;

  if (typeof props.href === 'string') {
    const {
      variant: _v,
      showPointer: _sp,
      children: _c,
      className: _cn,
      href,
      ...anchorProps
    } = props;
    void _v;
    void _sp;
    void _c;
    void _cn;
    return (
      <a href={href} className={composedClassName} {...anchorProps}>
        {showPointer && <PointerIcon className="h-[15px] w-[15px] shrink-0" />}
        <span>{children}</span>
      </a>
    );
  }

  const {
    variant: _v,
    showPointer: _sp,
    children: _c,
    className: _cn,
    type = 'button',
    ...buttonProps
  } = props;
  void _v;
  void _sp;
  void _c;
  void _cn;

  return (
    <button type={type} className={composedClassName} {...buttonProps}>
      {showPointer && <PointerIcon className="h-[15px] w-[15px] shrink-0" />}
      <span>{children}</span>
    </button>
  );
}
