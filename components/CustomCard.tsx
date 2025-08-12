'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export interface CustomCardProps extends React.HTMLAttributes<HTMLDivElement> {}

const CustomCard = React.forwardRef<HTMLDivElement, CustomCardProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'rounded-lg border border-gray-700 bg-gray-800 text-white shadow-sm',
        className
      )}
      {...props}
    />
  )
);
CustomCard.displayName = 'CustomCard';

export interface CustomCardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}

const CustomCardHeader = React.forwardRef<HTMLDivElement, CustomCardHeaderProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('flex flex-col space-y-1.5 p-6', className)}
      {...props}
    />
  )
);
CustomCardHeader.displayName = 'CustomCardHeader';

export interface CustomCardTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {}

const CustomCardTitle = React.forwardRef<HTMLHeadingElement, CustomCardTitleProps>(
  ({ className, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn(
        'text-2xl font-semibold leading-none tracking-tight',
        className
      )}
      {...props}
    />
  )
);
CustomCardTitle.displayName = 'CustomCardTitle';

export interface CustomCardDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {}

const CustomCardDescription = React.forwardRef<HTMLParagraphElement, CustomCardDescriptionProps>(
  ({ className, ...props }, ref) => (
    <p
      ref={ref}
      className={cn('text-sm text-muted-foreground', className)}
      {...props}
    />
  )
);
CustomCardDescription.displayName = 'CustomCardDescription';

export interface CustomCardContentProps extends React.HTMLAttributes<HTMLDivElement> {}

const CustomCardContent = React.forwardRef<HTMLDivElement, CustomCardContentProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('p-6 pt-0', className)} {...props} />
  )
);
CustomCardContent.displayName = 'CustomCardContent';

export interface CustomCardFooterProps extends React.HTMLAttributes<HTMLDivElement> {}

const CustomCardFooter = React.forwardRef<HTMLDivElement, CustomCardFooterProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('flex items-center p-6 pt-0', className)}
      {...props}
    />
  )
);
CustomCardFooter.displayName = 'CustomCardFooter';

export { CustomCard, CustomCardHeader, CustomCardFooter, CustomCardTitle, CustomCardDescription, CustomCardContent };
