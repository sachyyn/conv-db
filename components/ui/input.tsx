import * as React from "react"

import { cn } from "@/lib/utils"

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-[44px] w-full rounded-apple-sm border border-apple-light-gray bg-background px-3 py-2 text-[17px] font-normal ring-offset-background file:border-0 file:bg-transparent file:text-[17px] file:font-medium placeholder:text-apple-gray/60 focus:border-apple-blue focus:ring-2 focus:ring-apple-blue/50 focus:ring-opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-apple-blue focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1)]",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"

export { Input }
