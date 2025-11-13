import { cn } from '@/lib/utils'
import { ElementType, ComponentPropsWithoutRef } from 'react'

interface StarBorderProps<T extends ElementType> {
  as?: T
  color?: string
  speed?: string
  className?: string
  children: React.ReactNode
}

export function StarBorder<T extends ElementType = 'button'>({
  as,
  className,
  color,
  speed = '6s',
  children,
  ...props
}: StarBorderProps<T> &
  Omit<ComponentPropsWithoutRef<T>, keyof StarBorderProps<T>>) {
  const Component = as || ('button' as any)
  const defaultColor = color || 'hsl(var(--foreground))'

  return (
    <Component
      className={cn(
        'relative inline-block py-[1px] overflow-hidden rounded-[20px]',
        className
      )}
      {...(props as any)}
    >
      <div
        className={cn(
          'absolute w-[300%] h-[50%] bottom-[-11px] right-[-250%] rounded-full animate-star-movement-bottom z-0',
          'opacity-20 dark:opacity-70'
        )}
        style={{
          background: `radial-gradient(circle, ${defaultColor}, transparent 10%)`,
          animationDuration: speed,
        }}
      />
      <div
        className={cn(
          'absolute w-[300%] h-[50%] top-[-10px] left-[-250%] rounded-full animate-star-movement-top z-0',
          'opacity-20 dark:opacity-70'
        )}
        style={{
          background: `radial-gradient(circle, ${defaultColor}, transparent 10%)`,
          animationDuration: speed,
        }}
      />
      <div
        className={cn(
          'relative z-1 border-2 text-foreground text-center text-sm py-2 px-4 rounded-[20px]',
          'bg-gradient-to-b from-gray-900/90 to-black/90 border-gray-300/60',
          'shadow-lg shadow-gray-300/20'
        )}
      >
        {children}
      </div>
    </Component>
  )
}
