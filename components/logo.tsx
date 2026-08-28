import Image from 'next/image';
import React from 'react';
import { cn } from '@/lib/utils'; // Assuming you have a utility for class names

interface LogoProps extends React.HTMLAttributes<HTMLDivElement> {
  width?: number;
  height?: number;
}

/**
 * Renders the application logo.
 * Uses next/image for optimization.
 */
export function Logo({ className, width = 40, height = 40, ...props }: LogoProps) {
  return (
    <div className={cn('relative', className)} style={{ width, height }} {...props}>
      <Image
        src="/convDB.svg"
        alt="ConvDB Logo"
        fill // Use fill to make the image responsive within the container
        priority // Prioritize loading if the logo is above the fold (e.g., in the header)
        sizes={`(max-width: ${width}px) 100vw, ${width}px`} // Helps optimize image loading based on viewport
        className="object-contain" // Ensure the SVG scales correctly without distortion
      />
    </div>
  );
}
