import { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cn } from './cn';

interface CardProps extends ComponentPropsWithoutRef<'div'> {
  children: ReactNode;
  hover?: boolean;
  gradient?: boolean;
}

export function Card({
  children,
  hover = false,
  gradient = false,
  className,
  ...props
}: CardProps) {
  return (
    <div
      {...props}
      className={cn(
        'rounded-2xl p-6 glass',
        gradient && 'gradient-border',
        hover && 'card-hover',
        className,
      )}
    >
      {children}
    </div>
  );
}
