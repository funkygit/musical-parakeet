import * as React from "react"
import { Input } from "../ui/Input"
import { Label } from "../ui/Label"
import { Switch } from "../ui/Switch"
import { RichTextEditor } from "../ui/RichTextEditor"
import { cn } from "../../lib/utils"
import "./HalfYearInput.css"

export function HalfYearInput({ type, data, onChange, className, idPrefix, validationErrors }) {
    const isApplicable = data ? true : false; // If object exists, it's applicable. If null/undefined, it's N/A.
    // Actually, better to have a dedicated `isApplicable` field or handle null data.
    // Let's assume parent controls `data`. If `data` is null, it's N/A.

    // Helper to check error
    const hasError = (field) => validationErrors && validationErrors[`${idPrefix}-${field}`];

    const handleToggle = (checked) => {
        if (checked) {
            // Initialize with defaults if turning ON
            onChange({
                halfType: type,
                description: "",
                weightage: 0,
                targetValue: "",
                measurementCriteria: "",
                measurementFormula: "",
                measurementRemarks: ""
            });
        } else {
            // Set to null if turning OFF
            onChange(null);
        }
    };

    const handleChange = (field, value) => {
        if (!data) return;
        onChange({ ...data, [field]: value });
    };

    return (
        <div className={cn("half-year-input", className)}>
            <div className="half-year-header">
                <span className="half-year-title">{type} Objective</span>
                <div className="flex items-center gap-2">
                    <Label htmlFor={`na-toggle-${idPrefix}`} className="text-xs text-muted-foreground">
                        {isApplicable ? "Applicable" : "Not Applicable"}
                    </Label>
                    <Switch
                        id={`na-toggle-${idPrefix}`}
                        checked={isApplicable}
                        onCheckedChange={handleToggle}
                    />
                </div>
            </div>

            {isApplicable && (
                <div className="form-grid">
                    <div className="form-group">
                        <Label className={cn({ "text-destructive": hasError("description") })}>Description</Label>
                        <Label className={cn({ "text-destructive": hasError("description") })}>Description</Label>
                        <RichTextEditor
                            id={`${idPrefix}-description`}
                            className={cn("min-h-[100px]", { "border-destructive ring-destructive": hasError("description") })}
                            value={data.description || ""}
                            onChange={(value) => handleChange("description", value)}
                            placeholder="Objective description..."
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <Label className={cn({ "text-destructive": hasError("weightage") })}>Weightage (%)</Label>
                            <Input
                                id={`${idPrefix}-weightage`}
                                type="number"
                                min="0"
                                max="100"
                                className={cn({ "border-destructive ring-destructive": hasError("weightage") })}
                                value={data.weightage || 0}
                                onChange={(e) => handleChange("weightage", parseInt(e.target.value) || 0)}
                            />
                        </div>
                        <div className="form-group">
                            <Label className={cn({ "text-destructive": hasError("targetValue") })}>Target Value</Label>
                            <Input
                                id={`${idPrefix}-targetValue`}
                                className={cn({ "border-destructive ring-destructive": hasError("targetValue") })}
                                value={data.targetValue || ""}
                                onChange={(e) => handleChange("targetValue", e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <Label className={cn({ "text-destructive": hasError("measurementCriteria") })}>Measurement Criteria</Label>
                        <Label className={cn({ "text-destructive": hasError("measurementCriteria") })}>Measurement Criteria</Label>
                        <RichTextEditor
                            id={`${idPrefix}-measurementCriteria`}
                            className={cn("min-h-[80px]", { "border-destructive ring-destructive": hasError("measurementCriteria") })}
                            value={data.measurementCriteria || ""}
                            onChange={(value) => handleChange("measurementCriteria", value)}
                            placeholder="Criteria for success..."
                        />
                    </div>

                    {/* Optional fields based on JSON structure */}
                    <div className="form-row">
                        <div className="form-group">
                            <Label>Formula</Label>
                            <Input
                                id={`${idPrefix}-measurementFormula`}
                                value={data.measurementFormula || ""}
                                onChange={(e) => handleChange("measurementFormula", e.target.value)}
                            />
                        </div>
                        <div className="form-group">
                            <Label>Remarks</Label>
                            <Input
                                id={`${idPrefix}-measurementRemarks`}
                                value={data.measurementRemarks || ""}
                                onChange={(e) => handleChange("measurementRemarks", e.target.value)}
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
