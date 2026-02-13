import * as React from "react"
import { cn } from "../../lib/utils"
import "./Badge.css"

function Badge({ className, variant = "default", ...props }) {
    return (
        <div
            className={cn(
                "badge",
                {
                    "badge-default": variant === "default",
                    "badge-secondary": variant === "secondary",
                    "badge-destructive": variant === "destructive",
                    "badge-outline": variant === "outline",
                },
                className
            )}
            {...props}
        />
    )
}

export { Badge }
