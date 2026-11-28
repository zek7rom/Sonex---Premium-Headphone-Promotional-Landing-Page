import type { ButtonHTMLAttributes, AnchorHTMLAttributes } from 'react'
type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'dark' | 'outline' | 'light' }
export function Button({ variant = 'dark', className = '', children, ...props }: Props) {
  return <button className={'button button-' + variant + ' ' + className} {...props}>{children}</button>
}
export function ButtonLink({ variant = 'dark', className = '', children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: 'dark' | 'outline' | 'light' }) {
  return <a className={'button button-' + variant + ' ' + className} {...props}>{children}</a>
}
