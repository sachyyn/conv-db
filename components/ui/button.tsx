import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-apple-sm text-[17px] font-medium ring-offset-background transition-all duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-apple-blue/50 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 min-h-[44px] min-w-[44px]",
  {
    variants: {
      variant: {
        default:
          "bg-apple-blue text-white shadow-apple-sm hover:bg-[#3391FF] hover:scale-[1.02] disabled:bg-apple-light-gray disabled:text-apple-gray/50 disabled:shadow-none disabled:scale-100",
        destructive:
          "bg-apple-red text-white shadow-apple-sm hover:bg-apple-red/90 hover:scale-[1.02] disabled:bg-apple-light-gray disabled:text-apple-gray/50 disabled:shadow-none disabled:scale-100",
        outline:
          "border border-apple-blue text-apple-blue bg-transparent hover:bg-apple-blue/10 disabled:border-apple-light-gray disabled:text-apple-gray/50",
        secondary:
          "bg-apple-light-gray dark:bg-gray-700 text-black dark:text-white shadow-apple-sm hover:bg-apple-light-gray/80 dark:hover:bg-gray-600 hover:scale-[1.02] disabled:bg-apple-light-gray/50 disabled:text-apple-gray/50 disabled:shadow-none disabled:scale-100",
        ghost:
          "hover:bg-apple-light-gray/20 dark:hover:bg-gray-700/50 text-apple-blue disabled:text-apple-gray/50",
        link: "text-apple-blue underline-offset-4 hover:underline disabled:text-apple-gray/50",
      },
      size: {
        default: "px-4 py-[10px]",
        sm: "px-3 py-1.5 text-[15px] min-h-[36px] min-w-[36px]",
        lg: "px-6 py-3 text-[18px] min-h-[50px] min-w-[50px]",
        icon: "h-[44px] w-[44px] p-0 flex items-center justify-center",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
