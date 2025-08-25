import React, { useState, useId } from 'react'
import { cn } from '../../utils/cn'

export const Tabs = ({ children, defaultValue, className, id: providedId }) => {
  const [activeTab, setActiveTab] = useState(defaultValue)
  const generatedId = useId()
  const id = providedId || generatedId
  
  return (
    <div className={className} role="tablist">
      {React.Children.map(children, child =>
        React.cloneElement(child, { activeTab, setActiveTab, baseId: id })
      )}
    </div>
  )
}

export const TabsList = ({ children, activeTab, setActiveTab, baseId, className }) => {
  return (
    <div 
      className={cn('flex space-x-1 rounded-lg bg-gray-100 p-1', className)}
      role="tablist"
      aria-orientation="horizontal"
    >
      {React.Children.map(children, child =>
        React.cloneElement(child, { activeTab, setActiveTab, baseId })
      )}
    </div>
  )
}

export const TabsTrigger = ({ 
  children, 
  value, 
  activeTab, 
  setActiveTab, 
  baseId,
  className,
  disabled 
}) => {
  const isActive = activeTab === value
  const tabId = `${baseId}-tab-${value}`
  const panelId = `${baseId}-panel-${value}`

  return (
    <button
      id={tabId}
      role="tab"
      type="button"
      aria-selected={isActive}
      aria-controls={panelId}
      tabIndex={isActive ? 0 : -1}
      disabled={disabled}
      onClick={() => setActiveTab(value)}
      className={cn(
        'px-3 py-1.5 text-sm font-medium rounded-md transition-colors',
        'focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-1',
        isActive 
          ? 'bg-surface text-text-primary shadow-sm' 
          : 'text-text-secondary hover:text-text-primary',
        disabled && 'opacity-50 cursor-not-allowed',
        className
      )}
    >
      {children}
    </button>
  )
}

export const TabsContent = ({ 
  children, 
  value, 
  activeTab, 
  baseId,
  className 
}) => {
  const isActive = activeTab === value
  const tabId = `${baseId}-tab-${value}`
  const panelId = `${baseId}-panel-${value}`
  
  if (!isActive) return null

  return (
    <div 
      id={panelId}
      role="tabpanel"
      aria-labelledby={tabId}
      tabIndex={0}
      className={cn('mt-4 focus:outline-none', className)}
    >
      {children}
    </div>
  )
}
