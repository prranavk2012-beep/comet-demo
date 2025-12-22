import * as React from 'react'
import { cn } from '@/lib/utils'

export interface ToastProps {
  variant?: 'default' | 'success' | 'error' | 'warning' | 'info'
  title?: string
  description?: string
  duration?: number
  onClose?: () => void
}

const Toast = React.forwardRef<HTMLDivElement, ToastProps>(
  ({ variant = 'default', title, description, onClose }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'rounded-lg border bg-white shadow-lg p-4 w-full max-w-sm animate-in slide-in-from-bottom-5',
          {
            'border-green-200 bg-green-50': variant === 'success',
            'border-red-200 bg-red-50': variant === 'error',
            'border-yellow-200 bg-yellow-50': variant === 'warning',
            'border-blue-200 bg-blue-50': variant === 'info',
            'border-gray-200': variant === 'default',
          }
        )}
      >
        <div className="flex items-start justify-between">
          <div className="flex-1">
            {title && (
              <h4 className="font-semibold text-foreground mb-1">{title}</h4>
            )}
            {description && (
              <p className={cn('text-sm', {
                'text-green-700': variant === 'success',
                'text-red-700': variant === 'error',
                'text-yellow-700': variant === 'warning',
                'text-blue-700': variant === 'info',
                'text-muted-foreground': variant === 'default',
              })}>
                {description}
              </p>
            )}
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="ml-4 text-gray-400 hover:text-gray-600 flex-shrink-0"
              aria-label="Close notification"
            >
              ✕
            </button>
          )}
        </div>
      </div>
    )
  }
)
Toast.displayName = 'Toast'

export { Toast }