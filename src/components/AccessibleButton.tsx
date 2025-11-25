'use client'

import { ReactNode, ButtonHTMLAttributes } from 'react'

interface AccessibleButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'normal' | 'large' | 'xlarge'
  fullWidth?: boolean
  icon?: ReactNode
  voiceLabel?: string // What screen reader/voice should say
}

export default function AccessibleButton({
  children,
  variant = 'primary',
  size = 'large',
  fullWidth = false,
  icon,
  voiceLabel,
  className = '',
  ...props
}: AccessibleButtonProps) {
  const baseStyles = 'font-semibold rounded-xl transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3'

  const variantStyles = {
    primary: 'bg-teal-600 text-white hover:bg-teal-700 focus:ring-teal-500 shadow-lg hover:shadow-xl',
    secondary: 'bg-amber-500 text-white hover:bg-amber-600 focus:ring-amber-400 shadow-lg hover:shadow-xl',
    outline: 'bg-white text-teal-700 border-3 border-teal-600 hover:bg-teal-50 focus:ring-teal-500',
  }

  const sizeStyles = {
    normal: 'px-6 py-3 text-lg',
    large: 'px-8 py-4 text-xl min-h-[60px]',
    xlarge: 'px-10 py-5 text-2xl min-h-[72px]',
  }

  return (
    <button
      className={`
        ${baseStyles}
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      aria-label={voiceLabel || undefined}
      {...props}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
    </button>
  )
}
