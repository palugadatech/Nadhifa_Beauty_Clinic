import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-brand-rose text-white shadow hover:bg-brand-rose/90",
        destructive:
          "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline:
          "border border-brand-rose bg-background shadow-sm hover:bg-brand-pink/10 hover:text-brand-rose",
        secondary:
          "bg-brand-pink text-brand-rose shadow-sm hover:bg-brand-pink/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-brand-rose underline-offset-4 hover:underline",
        whatsapp: "bg-[#25D366] text-white shadow-lg hover:bg-[#22c35e] font-semibold",
      },
      size: {
        default: "h-11 px-8 py-2",
        sm: "h-9 rounded-md px-3 text-xs",
        lg: "h-12 rounded-full px-10 text-base",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

const Button = React.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button"
  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props}
    />
  )
})
Button.displayName = "Button"

export { Button, buttonVariants }
