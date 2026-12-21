'use client';

import { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
  neonBorder?: boolean;
}

export default function Card({
  children,
  hover = false,
  neonBorder = false,
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        'glass rounded-2xl p-6',
        hover && 'hover-lift cursor-pointer',
        neonBorder && 'border-primary/50',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
