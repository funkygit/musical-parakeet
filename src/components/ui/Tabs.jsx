import * as React from "react"
import { cn } from "../../lib/utils"
import "./Tabs.css"

const TabsContext = React.createContext(null);

const Tabs = React.forwardRef(({ className, value, onValueChange, defaultValue, children, ...props }, ref) => {
    const [activeTab, setActiveTab] = React.useState(value || defaultValue);

    React.useEffect(() => {
        if (value !== undefined) {
            setActiveTab(value);
        }
    }, [value]);

    const handleTabChange = (newValue) => {
        if (value === undefined) {
            setActiveTab(newValue);
        }
        onValueChange?.(newValue);
    };

    return (
        <TabsContext.Provider value={{ activeTab, handleTabChange }}>
            <div
                ref={ref}
                className={cn("tabs-root", className)}
                {...props}
            >
                {children}
            </div>
        </TabsContext.Provider>
    )
})
Tabs.displayName = "Tabs"

const TabsList = React.forwardRef(({ className, ...props }, ref) => (
    <div
        ref={ref}
        className={cn("tabs-list", className)}
        {...props}
    />
))
TabsList.displayName = "TabsList"

const TabsTrigger = React.forwardRef(({ className, value, ...props }, ref) => {
    const { activeTab, handleTabChange } = React.useContext(TabsContext);
    const isActive = activeTab === value;

    return (
        <button
            ref={ref}
            className={cn("tabs-trigger", className)}
            type="button"
            data-state={isActive ? "active" : "inactive"}
            onClick={() => handleTabChange(value)}
            {...props}
        />
    )
})
TabsTrigger.displayName = "TabsTrigger"

const TabsContent = React.forwardRef(({ className, value, children, ...props }, ref) => {
    const { activeTab } = React.useContext(TabsContext);

    if (activeTab !== value) return null;

    return (
        <div
            ref={ref}
            className={cn("tabs-content", className)}
            {...props}
        >
            {children}
        </div>
    )
})
TabsContent.displayName = "TabsContent"

export { Tabs, TabsList, TabsTrigger, TabsContent }
