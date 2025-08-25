import React from 'react'
import { cn } from '../../utils/cn'

export const Card = ({ children, className, ...props }) => {
  return (
    <div
      className={cn(
        'rounded-lg bg-surface p-6 shadow-card border',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}