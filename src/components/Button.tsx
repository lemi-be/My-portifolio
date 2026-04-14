import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

type SharedProps = {
  children: ReactNode
  variant?: 'primary' | 'secondary'
  className?: string
}

type AnchorProps = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string
  }

type NativeButtonProps = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined
  }

const baseClassName = 'button-reset inline-flex items-center justify-center gap-2'

function getVariantClassName(variant: 'primary' | 'secondary') {
  return variant === 'primary' ? 'button-primary' : 'button-secondary'
}

export function Button({ children, variant = 'primary', className = '', href, ...props }: AnchorProps | NativeButtonProps) {
  const composedClassName = `${baseClassName} ${getVariantClassName(variant)} ${className}`.trim()

  if (href) {
    const anchorProps = props as AnchorHTMLAttributes<HTMLAnchorElement>

    return (
      <a className={composedClassName} {...anchorProps} href={href}>
        {children}
      </a>
    )
  }

  return (
    <button className={composedClassName} {...(props as NativeButtonProps)}>
      {children}
    </button>
  )
}
