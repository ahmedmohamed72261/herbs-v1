import * as React from "react";
import { cn } from "@/src/shared/utils/cn";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "accent";
  size?: "sm" | "md" | "lg";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-xl font-sans font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background dark:ring-offset-dark-background cursor-pointer",
          {
            "bg-primary text-primary-foreground hover:bg-primary/90 shadow-md dark:bg-dark-primary dark:text-dark-primary-foreground dark:hover:bg-dark-primary/90": variant === "primary",
            "bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-md": variant === "secondary",
            "bg-accent text-accent-foreground hover:bg-accent/90 shadow-md shadow-accent/20 hover:-translate-y-0.5": variant === "accent",
            "border border-outline-variant/60 dark:border-dark-outline-variant/60 bg-surface/60 dark:bg-dark-surface/60 backdrop-blur-md hover:bg-accent/10 text-foreground dark:text-dark-foreground hover:border-accent hover:text-accent": variant === "outline",
            "bg-transparent hover:bg-accent/10 text-foreground dark:text-dark-foreground": variant === "ghost",
            "h-9 px-5 text-xs tracking-wide": size === "sm",
            "h-11 px-7 text-sm tracking-wide": size === "md",
            "h-13 px-9 text-base tracking-wide": size === "lg",
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
