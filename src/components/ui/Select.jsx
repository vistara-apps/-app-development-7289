import React, { forwardRef } from 'react'
import { cn } from '../../utils/cn'
import { ChevronDown } from 'lucide-react'

export const Select = forwardRef(({ 
  children, 
  className, 
  id,
  label,
  error,
  required,
  disabled,
  'aria-label': ariaLabel,
  'aria-describedby': ariaDescribedby,
  ...props 
}, ref) => {
  const selectId = id || props.name;
  
  return (
    <div className="relative">
      <select
        ref={ref}
        id={selectId}
        disabled={disabled}
        aria-invalid={error ? 'true' : 'false'}
        aria-label={!label ? ariaLabel : undefined}
        aria-describedby={ariaDescribedby}
        aria-required={required}
        aria-disabled={disabled}
        className={cn(
          'flex h-10 w-full appearance-none rounded-md border bg-surface px-3 py-2 pr-8 text-sm',
          'focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent',
          'disabled:cursor-not-allowed disabled:opacity-50',
          error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300',
          className
        )}
        {...props}
      >
        {children}
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-text-secondary">
        <ChevronDown className="h-4 w-4" />
      </div>
    </div>
  )
})
