import * as React from "react"
import { Badge } from "../ui/Badge"
import { Progress } from "../ui/Progress"
import { cn } from "../../lib/utils"
import "./ObjectiveCard.css"

export function ObjectiveCard({ objective, projectTitle, variant = "whole-year", period = "H1" }) {
    // variant: "whole-year" | "period"
    // period: "H1" | "H2" (only used if variant="period")

    const getHalfData = (type) => objective.halves.find(h => h && h.halfType === type);

    const renderHalf = (type) => {
        const data = getHalfData(type);
        if (!data) return <div className="half-section"><div className="na-text">Not Applicable</div></div>;

        return (
            <div className="half-section">
                <div className="half-header">
                    <span>{type}</span>
                    <Badge variant="outline">{data.weightage}% Weight</Badge>
                </div>
                <div className="half-content space-y-2">
                    <p className="min-h-[3rem]">{data.description}</p>

                    <div className="metric-row">
                        <span className="text-muted-foreground">Target:</span>
                        <span className="font-medium">{data.targetValue || "-"}</span>
                    </div>
                    <div className="metric-row">
                        <span className="text-muted-foreground">Criteria:</span>
                        <span className="font-medium">{data.measurementCriteria || "-"}</span>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="objective-card">
            <div className="objective-card-header">
                <div>
                    <div className="objective-project">{projectTitle}</div>
                    <div className="objective-title">{objective.sequence}. {objective.title}</div>
                </div>
                {/* Status badge could go here if objective had a status */}
            </div>

            <div className={cn("objective-body", { "whole-year-split": variant === "whole-year" })}>
                {variant === "whole-year" ? (
                    <>
                        {renderHalf("H1")}
                        {renderHalf("H2")}
                    </>
                ) : (
                    renderHalf(period)
                )}
            </div>
        </div>
    )
}
