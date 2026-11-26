import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-foreground text-background shadow-subtle",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground",
        accent:
          "border-terracotta-200 bg-terracotta-50 text-terracotta-800 dark:bg-terracotta-950 dark:border-terracotta-800 dark:text-terracotta-100",
        terracotta:
          "border-terracotta-200 bg-terracotta-100/70 text-terracotta-800 dark:bg-terracotta-950 dark:border-terracotta-800 dark:text-terracotta-100",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground",
        outline: "text-foreground border-border bg-card/40",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
