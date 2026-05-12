import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-white hover:bg-primary-light",
        secondary:
          "bg-secondary text-white hover:bg-secondary-dark",
        destructive:
          "bg-red-100 text-red-800 hover:bg-red-200",
        outline:
          "border border-primary text-primary hover:bg-primary hover:text-white",
        success:
          "bg-green-100 text-green-800 hover:bg-green-200",
        gold:
          "bg-secondary/20 text-secondary-dark border border-secondary/40",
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