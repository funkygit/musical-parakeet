import * as React from "react"
import { useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { Collapsible } from "../ui/Collapsible"
import { Button } from "../ui/Button"
import { Input } from "../ui/Input"
import { HalfYearInput } from "./HalfYearInput"
import { Trash2, GripVertical } from "lucide-react"
import { cn } from "../../lib/utils"

export function SortableObjectiveItem({
    objective,
    index,
    projectProjectId,
    updateObjective,
    removeObjective,
    validationErrors
}) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging
    } = useSortable({ id: objective.objectiveId });

    const titleId = `proj-${projectProjectId}-obj-${objective.objectiveId}-title`;
    // Check if title has error
    const isTitleInvalid = validationErrors && validationErrors[titleId];

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        zIndex: isDragging ? 1 : 0,
        opacity: isDragging ? 0.5 : 1,
    };

    return (
        <div ref={setNodeRef} style={style} className={cn("border rounded-md bg-white mb-4", { "shadow-lg": isDragging })}>
            <Collapsible
                title={
                    <div className="flex items-center gap-2">
                        <span
                            {...attributes}
                            {...listeners}
                            className="cursor-move text-muted-foreground hover:text-foreground touch-none"
                            title="Drag to reorder"
                        >
                            <GripVertical className="h-4 w-4" />
                        </span>
                        <span className={cn({ "text-destructive": isTitleInvalid })}>
                            {objective.sequence}. {objective.title || "Untitled Objective"}
                        </span>
                    </div>
                }
            >
                <div className="flex flex-col gap-6">
                    <div className="flex gap-4">
                        <div className="w-16">
                            <label className="text-xs font-semibold">Seq</label>
                            <Input
                                type="number"
                                value={objective.sequence}
                                className="bg-muted"
                                readOnly
                                disabled
                            />
                        </div>
                        <div className="flex-1">
                            <label className={cn("text-xs font-semibold", { "text-destructive": isTitleInvalid })}>Title</label>
                            <Input
                                id={titleId}
                                value={objective.title}
                                onChange={(e) => updateObjective(projectProjectId, index, { ...objective, title: e.target.value })}
                                className={cn({ "border-destructive ring-destructive": isTitleInvalid })}
                            />
                        </div>
                        <div className="flex items-end">
                            <Button
                                variant="destructive"
                                size="icon"
                                onClick={() => removeObjective(projectProjectId, index)}
                                title="Remove Objective"
                            >
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <HalfYearInput
                            type="H1"
                            data={objective.halves.find(h => h && h.halfType === "H1") || null}
                            idPrefix={`proj-${projectProjectId}-obj-${objective.objectiveId}-h1`}
                            validationErrors={validationErrors}
                            onChange={(newData) => {
                                const newHalves = [...objective.halves];
                                const h1Index = newHalves.findIndex(h => h && h.halfType === "H1");
                                if (newData) {
                                    if (h1Index >= 0) newHalves[h1Index] = newData;
                                    else newHalves.push(newData);
                                } else {
                                    if (h1Index >= 0) newHalves.splice(h1Index, 1);
                                }
                                updateObjective(projectProjectId, index, { ...objective, halves: newHalves });
                            }}
                        />
                        <HalfYearInput
                            type="H2"
                            data={objective.halves.find(h => h && h.halfType === "H2") || null}
                            idPrefix={`proj-${projectProjectId}-obj-${objective.objectiveId}-h2`}
                            validationErrors={validationErrors}
                            onChange={(newData) => {
                                const newHalves = [...objective.halves];
                                const h2Index = newHalves.findIndex(h => h && h.halfType === "H2");
                                if (newData) {
                                    if (h2Index >= 0) newHalves[h2Index] = newData;
                                    else newHalves.push(newData);
                                } else {
                                    if (h2Index >= 0) newHalves.splice(h2Index, 1);
                                }
                                updateObjective(projectProjectId, index, { ...objective, halves: newHalves });
                            }}
                        />
                    </div>
                </div>
            </Collapsible>
        </div>
    );
}
