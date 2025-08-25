import React from 'react'
import { cn } from '../../utils/cn'

const buttonVariants = {
  default: 'bg-primary text-white hover:bg-blue-600',
  outline: 'border border-gray-300 bg-transparent hover:bg-gray-50',
  secondary: 'bg-gray-100 text-text-primary hover:bg-gray-200',
  destructive: 'bg-red-500 text-white hover:bg-red-600',
}

export const Button = ({ 
  children, 
  variant = 'default', 
  size = 'default',
  className,
  ...props 
}) => {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none',
        buttonVariants[variant],
        size === 'sm' ? 'h-8 px-3' : size === 'lg' ? 'h-12 px-6' : 'h-10 px-4',
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}