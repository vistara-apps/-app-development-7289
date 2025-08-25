import React from 'react'
import { cn } from '../../utils/cn'
import { AlertCircle, XCircle, AlertTriangle, Info } from 'lucide-react'

const variantStyles = {
  error: 'bg-red-50 text-red-800 border-red-200',
  warning: 'bg-yellow-50 text-yellow-800 border-yellow-200',
  info: 'bg-blue-50 text-blue-800 border-blue-200',
  success: 'bg-green-50 text-green-800 border-green-200',
}

const variantIcons = {
  error: XCircle,
  warning: AlertTriangle,
  info: Info,
  success: Info,
}

export const ErrorMessage = ({
  title,
  children,
  variant = 'error',
  className,
  ...props
}) => {
  const Icon = variantIcons[variant]

  return (
    <div
      className={cn(
        'p-4 rounded-lg border flex items-start',
        variantStyles[variant],
        className
      )}
      role="alert"
      {...props}
    >
      <Icon className="h-5 w-5 mr-3 flex-shrink-0 mt-0.5" aria-hidden="true" />
      
      <div>
        {title && (
          <h3 className="font-medium mb-1">{title}</h3>
        )}
        
        {children && (
          <div className="text-sm">{children}</div>
        )}
      </div>
    </div>
  )
}
