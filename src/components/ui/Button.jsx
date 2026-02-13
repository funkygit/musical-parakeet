import * as React from "react"
import { cn } from "../../lib/utils"
import "./Button.css"

const Button = React.forwardRef(({ className, variant = "default", size = "md", ...props }, ref) => {
    const Comp = "button"
    return (
        <Comp
            className={cn(
                "btn",
                {
                    "btn-default": variant === "default",
                    "btn-destructive": variant === "destructive",
                    "btn-outline": variant === "outline",
                    "btn-secondary": variant === "secondary",
                    "btn-ghost": variant === "ghost",
                    "btn-link": variant === "link",
                    "btn-md": size === "default" || size === "md",
                    "btn-sm": size === "sm",
                    "btn-lg": size === "lg",
                    "btn-icon": size === "icon",
                },
                className
            )}
            ref={ref}
            {...props}
        />
    )
})
Button.displayName = "Button"

export { Button }
