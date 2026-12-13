import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 cursor-pointer items-center justify-center rounded-[4px] border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-[background-color,border-color,color,transform,box-shadow] duration-150 ease-out outline-none select-none touch-manipulation focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-[3px_3px_0_0_var(--autumn-leaf)] hover:translate-x-[3px] hover:translate-y-[3px] hover:bg-primary hover:shadow-[0px_0px_0_0_var(--autumn-leaf)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none",
        outline:
          "border-onyx/25 bg-background text-foreground shadow-[2px_2px_0_0_rgb(12_9_13/0.2)] hover:translate-x-[2px] hover:translate-y-[2px] hover:border-onyx hover:bg-background hover:shadow-[0px_0px_0_0_rgb(12_9_13/0.2)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none aria-expanded:bg-paper aria-expanded:text-foreground",
        inverse:
          "border-white/25 bg-onyx text-paper shadow-[3px_3px_0_0_var(--sunlit-clay)] hover:translate-x-[3px] hover:translate-y-[3px] hover:border-clay hover:bg-onyx hover:shadow-[0px_0px_0_0_var(--sunlit-clay)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none",
        secondary:
          "bg-onyx text-paper shadow-[2px_2px_0_0_var(--sunlit-clay)] hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-onyx hover:shadow-[0px_0px_0_0_var(--sunlit-clay)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none aria-expanded:bg-ink-soft",
        ghost:
          "hover:bg-paper hover:text-foreground aria-expanded:bg-paper aria-expanded:text-foreground",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20",
        link: "text-foreground underline decoration-leaf underline-offset-4 hover:decoration-foreground",
      },
      size: {
        default:
          "h-9 gap-1.5 px-3.5 has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3",
        xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1.5 rounded-[min(var(--radius-md),12px)] px-3 text-[0.8125rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-11 gap-2 px-5 text-[0.9375rem] font-semibold has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4",
        xl: "h-13 gap-3 px-6 text-base font-semibold has-data-[icon=inline-end]:pr-5 has-data-[icon=inline-start]:pl-5",
        icon: "size-8",
        "icon-xs":
          "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
        "icon-lg": "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
