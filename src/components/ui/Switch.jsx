import * as React from "react"
import { cn } from "../../lib/utils"
import "./Switch.css"

const Switch = React.forwardRef(({ className, checked, onCheckedChange, ...props }, ref) => {
    const handleClick = () => {
        if (onCheckedChange) {
            onCheckedChange(!checked);
        }
    }

    return (
        <button
            type="button"
            role="switch"
            aria-checked={checked}
            dataset-state={checked ? "checked" : "unchecked"}
            onClick={handleClick}
            ref={ref}
            className={cn("switch-root", className)}
            {...props}
        >
            <span className="switch-thumb" />
        </button>
    )
})
Switch.displayName = "Switch"

export { Switch }
