import React from 'react'
import { cn } from '../../utils/cn'
import { Button } from './Button'

export const EmptyState = ({
  icon: Icon,
  title,
  description,
  action,
  actionText,
  className,
  ...props
}) => {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center text-center p-8',
        className
      )}
      {...props}
    >
      {Icon && (
        <div className="mb-4 text-gray-400">
          <Icon className="h-12 w-12" aria-hidden="true" />
        </div>
      )}
      
      {title && (
        <h3 className="text-lg font-medium mb-2">{title}</h3>
      )}
      
      {description && (
        <p className="text-text-secondary mb-6 max-w-md">{description}</p>
      )}
      
      {action && actionText && (
        <Button onClick={action}>{actionText}</Button>
      )}
    </div>
  )
}
