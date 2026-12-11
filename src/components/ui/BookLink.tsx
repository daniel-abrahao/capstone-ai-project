import { Link } from 'react-router'
import type { LinkProps } from 'react-router'

export function BookLink({ className = '', ...rest }: LinkProps) {
  return <Link className={`text-link underline hover:text-[#a6c8ff] ${className}`} {...rest} />
}
