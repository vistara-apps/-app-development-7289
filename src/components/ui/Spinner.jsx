import React from 'react'
import { cn } from '../../utils/cn'

export const Spinner = ({ 
  className, 
  size = 'default', 
  variant = 'primary',
  'aria-label': ariaLabel = 'Loading'
}) => {
  const sizeClasses = {
    sm: 'h-4 w-4 border-2',
    default: 'h-6 w-6 border-2',
    lg: 'h-8 w-8 border-3',
    xl: 'h-12 w-12 border-4'
  }

  const variantClasses = {
    primary: 'border-primary/30 border-t-primary',
    white: 'border-white/30 border-t-white',
    gray: 'border-gray-300/30 border-t-gray-300'
  }

  return (
    <div
      role="status"
      aria-label={ariaLabel}
      className={cn('inline-block animate-spin rounded-full', sizeClasses[size], variantClasses[variant], className)}
    >
      <span className="sr-only">{ariaLabel}</span>
    </div>
  )
}

export const ButtonSpinner = ({ className, ...props }) => {
  return <Spinner size="sm" className={cn('mr-2', className)} {...props} />
}

export const PageSpinner = ({ className, ...props }) => {
  return (
    <div className="flex h-32 w-full items-center justify-center">
      <Spinner size="lg" className={className} {...props} />
    </div>
  )
}

export const FullPageSpinner = ({ className, ...props }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-surface/80 backdrop-blur-sm">
      <Spinner size="xl" className={className} {...props} />
    </div>
  )
}
