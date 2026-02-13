import * as React from "react"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../ui/Tabs"
import { Button } from "../ui/Button"
import { Plus } from "lucide-react"
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
} from '@dnd-kit/sortable';

import { SortableObjectiveItem } from "./SortableObjectiveItem"
import "./ObjectiveForm.css"

export function ObjectiveForm({ employeeData, onChange, validationErrors }) {
    const [activeTab, setActiveTab] = React.useState(employeeData?.projects?.[0]?.projectId?.toString());

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const handleProjectChange = (projectId, newProjectData) => {
        const newProjects = employeeData.projects.map(p =>
            p.projectId === projectId ? newProjectData : p
        );
        onChange({ ...employeeData, projects: newProjects });
    };

    const resequenceObjectives = (objectives) => {
        return objectives.map((obj, index) => ({
            ...obj,
            sequence: index + 1
        }));
    };

    const handleDragEnd = (event, projectId) => {
        const { active, over } = event;

        if (active.id !== over.id) {
            const project = employeeData.projects.find(p => p.projectId === projectId);
            const oldIndex = project.objectives.findIndex(o => o.objectiveId === active.id);
            const newIndex = project.objectives.findIndex(o => o.objectiveId === over.id);

            const newObjectives = arrayMove(project.objectives, oldIndex, newIndex);
            const resequenced = resequenceObjectives(newObjectives);

            handleProjectChange(projectId, {
                ...project,
                objectives: resequenced
            });
        }
    };

    const addObjective = (projectId) => {
        const project = employeeData.projects.find(p => p.projectId === projectId);
        const newObjective = {
            objectiveId: Date.now(),
            sequence: project.objectives.length + 1,
            title: "New Objective",
            halves: [
                { halfType: "H1", weightage: 0, description: "" },
                { halfType: "H2", weightage: 0, description: "" }
            ]
        };
        handleProjectChange(projectId, {
            ...project,
            objectives: [...project.objectives, newObjective]
        });
    };

    const updateObjective = (projectId, objectiveIndex, newObjective) => {
        const project = employeeData.projects.find(p => p.projectId === projectId);
        const newObjectives = [...project.objectives];
        newObjectives[objectiveIndex] = newObjective;
        handleProjectChange(projectId, { ...project, objectives: newObjectives });
    };

    const removeObjective = (projectId, objectiveIndex) => {
        const project = employeeData.projects.find(p => p.projectId === projectId);
        const newObjectives = project.objectives.filter((_, i) => i !== objectiveIndex);
        const resequenced = resequenceObjectives(newObjectives);
        handleProjectChange(projectId, { ...project, objectives: resequenced });
    };

    const calculateTotalWeight = (objectives, halfType) => {
        return objectives.reduce((sum, obj) => {
            const half = obj.halves.find(h => h && h.halfType === halfType);
            return sum + (half ? (half.weightage || 0) : 0);
        }, 0);
    };

    if (!employeeData?.projects?.length) return <div>No projects assigned.</div>;

    return (
        <div className="objective-form-container">
            <Tabs
                value={activeTab}
                onValueChange={setActiveTab}
            >
                <TabsList>
                    {employeeData.projects.map(project => (
                        <TabsTrigger key={project.projectId} value={project.projectId.toString()}>
                            Project {project.projectId}
                        </TabsTrigger>
                    ))}
                </TabsList>

                {employeeData.projects.map(project => {
                    const h1Total = calculateTotalWeight(project.objectives, "H1");
                    const h2Total = calculateTotalWeight(project.objectives, "H2");

                    return (
                        <TabsContent key={project.projectId} value={project.projectId.toString()}>
                            <div className="project-summary-panel">
                                <div className="summary-item">
                                    <span className="summary-label">H1 Total Weight</span>
                                    <span className={`summary-value ${h1Total !== 100 ? "error" : ""}`}>{h1Total}%</span>
                                </div>
                                <div className="summary-item">
                                    <span className="summary-label">H2 Total Weight</span>
                                    <span className={`summary-value ${h2Total !== 100 ? "error" : ""}`}>{h2Total}%</span>
                                </div>
                            </div>

                            <div className="flex flex-col gap-4">
                                <DndContext
                                    sensors={sensors}
                                    collisionDetection={closestCenter}
                                    onDragEnd={(e) => handleDragEnd(e, project.projectId)}
                                >
                                    <SortableContext
                                        items={project.objectives.map(o => o.objectiveId)}
                                        strategy={verticalListSortingStrategy}
                                    >
                                        {project.objectives.map((objective, index) => (
                                            <SortableObjectiveItem
                                                key={objective.objectiveId}
                                                objective={objective}
                                                index={index}
                                                projectProjectId={project.projectId}
                                                updateObjective={updateObjective}
                                                removeObjective={removeObjective}
                                                validationErrors={validationErrors}
                                            />
                                        ))}
                                    </SortableContext>
                                </DndContext>

                                <Button onClick={() => addObjective(project.projectId)} className="w-full" variant="outline">
                                    <Plus className="mr-2 h-4 w-4" /> Add Objective
                                </Button>
                            </div>
                        </TabsContent>
                    );
                })}
            </Tabs>
        </div>
    )
}
