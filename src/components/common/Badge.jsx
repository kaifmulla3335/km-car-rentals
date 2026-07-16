import clsx from 'clsx'
const variants = {
  popular: 'bg-yellow-100 text-yellow-700',
  new:     'bg-green-100 text-green-700',
  luxury:  'bg-purple-100 text-purple-700',
  default: 'bg-surface-100 text-surface-600',
}
export default function Badge({ variant = 'default', children, className }) {
  return (
    <span className={clsx('badge text-[10px] font-semibold tracking-wide uppercase', variants[variant], className)}>
      {children}
    </span>
  )
}
