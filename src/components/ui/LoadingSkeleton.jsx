import React from 'react'
import { cn } from '../../utils/cn'

export const LoadingSkeleton = ({ className, width, height, rounded = 'md' }) => {
  return (
    <div
      className={cn(
        'animate-pulse bg-gray-200',
        {
          'rounded-sm': rounded === 'sm',
          'rounded-md': rounded === 'md',
          'rounded-lg': rounded === 'lg',
          'rounded-full': rounded === 'full',
        },
        className
      )}
      style={{
        width: width,
        height: height,
      }}
      aria-hidden="true"
    />
  )
}

export const CardSkeleton = ({ className }) => {
  return (
    <div className={cn('space-y-3', className)}>
      <LoadingSkeleton className="w-full h-24" rounded="lg" />
      <LoadingSkeleton className="w-2/3 h-4" />
      <LoadingSkeleton className="w-full h-10" />
    </div>
  )
}

export const TextSkeleton = ({ lines = 3, className }) => {
  return (
    <div className={cn('space-y-2', className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <LoadingSkeleton 
          key={i} 
          className={cn(
            'h-4',
            i === lines - 1 ? 'w-4/6' : 'w-full'
          )} 
        />
      ))}
    </div>
  )
}

export const TableRowSkeleton = ({ columns = 4, className }) => {
  return (
    <div className={cn('flex space-x-4 py-3', className)}>
      {Array.from({ length: columns }).map((_, i) => (
        <LoadingSkeleton 
          key={i} 
          className={cn(
            'h-6',
            i === 0 ? 'w-12 flex-shrink-0' : 'flex-1'
          )} 
        />
      ))}
    </div>
  )
}

export const StatSkeleton = ({ className }) => {
  return (
    <div className={cn('space-y-2', className)}>
      <LoadingSkeleton className="w-1/3 h-4" />
      <LoadingSkeleton className="w-1/2 h-8" />
      <LoadingSkeleton className="w-2/3 h-4" />
    </div>
  )
}
