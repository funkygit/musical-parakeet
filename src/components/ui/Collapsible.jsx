import * as React from "react"
import { cn } from "../../lib/utils"
import { ChevronDown, ChevronRight } from "lucide-react"
import "./Collapsible.css"

const Collapsible = React.forwardRef(({ className, open, onOpenChange, title, children, ...props }, ref) => {
    const [isOpen, setIsOpen] = React.useState(open || false);

    React.useEffect(() => {
        if (open !== undefined) {
            setIsOpen(open);
        }
    }, [open]);

    const handleToggle = () => {
        const newState = !isOpen;
        if (open === undefined) {
            setIsOpen(newState);
        }
        onOpenChange?.(newState);
    };

    return (
        <div
            ref={ref}
            className={cn("collapsible-root", className)}
            {...props}
        >
            <button
                type="button"
                className="collapsible-trigger"
                onClick={handleToggle}
                data-state={isOpen ? "open" : "closed"}
            >
                <span>{title}</span>
                {isOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
            </button>
            <div
                className="collapsible-content"
                data-state={isOpen ? "open" : "closed"}
            >
                <div className="p-4">
                    {children}
                </div>
            </div>
        </div>
    )
})
Collapsible.displayName = "Collapsible"

export { Collapsible }
