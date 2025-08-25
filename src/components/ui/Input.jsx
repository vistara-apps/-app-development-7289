import React, { forwardRef } from 'react'
import { cn } from '../../utils/cn'

export const Input = forwardRef(({ 
  className, 
  type = 'text', 
  id,
  label,
  error,
  required,
  disabled,
  'aria-label': ariaLabel,
  'aria-describedby': ariaDescribedby,
  ...props 
}, ref) => {
  const inputId = id || props.name;
  
  return (
    <input
      ref={ref}
      type={type}
      id={inputId}
      disabled={disabled}
      aria-invalid={error ? 'true' : 'false'}
      aria-label={!label ? ariaLabel : undefined}
      aria-describedby={ariaDescribedby}
      aria-required={required}
      aria-disabled={disabled}
      className={cn(
        'flex h-10 w-full rounded-md border bg-surface px-3 py-2 text-sm',
        'placeholder:text-text-secondary',
        'focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent',
        'disabled:cursor-not-allowed disabled:opacity-50',
        error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300',
        className
      )}
      {...props}
    />
  )
})
