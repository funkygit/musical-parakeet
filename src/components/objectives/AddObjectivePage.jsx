import * as React from "react"
import { ObjectiveForm } from "./ObjectiveForm"
import { ObjectiveCard } from "./ObjectiveCard"
import { Button } from "../ui/Button"
import "./AddObjectivePage.css"

const INITIAL_DATA = {
    employeeId: 1,
    projects: [
        {
            projectId: 101,
            name: "Cloud Migration",
            objectives: [
                {
                    objectiveId: 5001,
                    sequence: 1,
                    title: "Improve Deployment Automation",
                    halves: [
                        {
                            halfType: "H1",
                            description: "Automate 50% of deployment pipeline.",
                            weightage: 40,
                            targetValue: "50% Coverage",
                            measurementCriteria: "CI/CD Logs",
                            measurementFormula: "",
                            measurementRemarks: ""
                        },
                        {
                            halfType: "H2",
                            description: "Achieve 100% automated rollback.",
                            weightage: 60,
                            targetValue: "Zero Downtime",
                            measurementCriteria: "Rollback Tests",
                            measurementFormula: "",
                            measurementRemarks: ""
                        }
                    ]
                }
            ]
        },
        {
            projectId: 102,
            name: "Security Audit",
            objectives: []
        }
    ]
};

export function AddObjectivePage() {
    const [data, setData] = React.useState(INITIAL_DATA);
    const [viewMode, setViewMode] = React.useState("form"); // form | preview

    const [validationErrors, setValidationErrors] = React.useState({});

    const handleSave = () => {
        console.log("Saving Draft:", JSON.stringify(data, null, 2));
        alert("Draft saved! Check console.");
    };

    const validateData = () => {
        const newErrors = {};
        let firstErrorId = null;

        data.projects.forEach(project => {
            // 1. Validate Weightage
            let h1Total = 0;
            let h2Total = 0;

            project.objectives.forEach(obj => {
                // IDs
                const titleId = `proj-${project.projectId}-obj-${obj.objectiveId}-title`;
                if (!obj.title.trim()) {
                    newErrors[titleId] = true;
                    if (!firstErrorId) firstErrorId = titleId;
                }

                const h1 = obj.halves.find(h => h && h.halfType === "H1");
                const h2 = obj.halves.find(h => h && h.halfType === "H2");

                if (h1) {
                    h1Total += (h1.weightage || 0);
                    const prefix = `proj-${project.projectId}-obj-${obj.objectiveId}-h1`;

                    const stripHtml = (html) => {
                        if (!html) return "";
                        return html.replace(/<[^>]*>?/gm, '').trim();
                    };

                    if (!stripHtml(h1.description)) {
                        const id = `${prefix}-description`;
                        newErrors[id] = true;
                        if (!firstErrorId) firstErrorId = id;
                    }
                    if (!h1.targetValue?.trim()) {
                        const id = `${prefix}-targetValue`;
                        newErrors[id] = true;
                        if (!firstErrorId) firstErrorId = id;
                    }
                    if (!stripHtml(h1.measurementCriteria)) {
                        const id = `${prefix}-measurementCriteria`;
                        newErrors[id] = true;
                        if (!firstErrorId) firstErrorId = id;
                    }
                }

                if (h2) {
                    h2Total += (h2.weightage || 0);
                    const prefix = `proj-${project.projectId}-obj-${obj.objectiveId}-h2`;

                    const stripHtml = (html) => {
                        if (!html) return "";
                        return html.replace(/<[^>]*>?/gm, '').trim();
                    };

                    if (!stripHtml(h2.description)) {
                        const id = `${prefix}-description`;
                        newErrors[id] = true;
                        if (!firstErrorId) firstErrorId = id;
                    }
                    if (!h2.targetValue?.trim()) {
                        const id = `${prefix}-targetValue`;
                        newErrors[id] = true;
                        if (!firstErrorId) firstErrorId = id;
                    }
                    if (!stripHtml(h2.measurementCriteria)) {
                        const id = `${prefix}-measurementCriteria`;
                        newErrors[id] = true;
                        if (!firstErrorId) firstErrorId = id;
                    }
                }
            });

            if (h1Total !== 100) {
                // Global error for project, maybe show toast or alert, but strict requirement is highlighting fields.
                // For sum errors, we might not have a specific field to highlight, or we could highlight all weightage fields?
                // For now, keeping the alert for sum errors, but fields are handled above.
                // Or we could attach error to the tab trigger?
            }
        });

        setValidationErrors(newErrors);
        return { newErrors, firstErrorId };
    };

    const handleSubmit = () => {
        // Clear previous errors first
        setValidationErrors({});

        const { newErrors, firstErrorId } = validateData();

        // Check for weightage sums
        let sumErrors = [];
        data.projects.forEach(p => {
            const h1 = p.objectives.reduce((s, o) => s + (o.halves.find(h => h && h.halfType === "H1")?.weightage || 0), 0);
            const h2 = p.objectives.reduce((s, o) => s + (o.halves.find(h => h && h.halfType === "H2")?.weightage || 0), 0);
            if (h1 !== 100) sumErrors.push(`Project ${p.name}: H1 Total ${h1}% (Must be 100%)`);
            if (h2 !== 100) sumErrors.push(`Project ${p.name}: H2 Total ${h2}% (Must be 100%)`);
        });

        if (Object.keys(newErrors).length > 0 || sumErrors.length > 0) {
            // Focus first error
            if (firstErrorId) {
                const element = document.getElementById(firstErrorId);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    element.focus();
                }
            }

            let alertMsg = "";
            if (sumErrors.length > 0) {
                alertMsg += "Validation Errors:\n" + sumErrors.join("\n") + "\n\n";
            }
            if (Object.keys(newErrors).length > 0) {
                alertMsg += "Please check the highlighted missing fields.";
            }

            if (alertMsg) alert(alertMsg);
            return;
        }

        console.log("Submitting Data:", JSON.stringify(data, null, 2));
        alert("Validation Success! Data submitted. Check console.");
    };

    return (
        <div className="container py-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Manage Objectives</h1>
                <div className="flex gap-2">
                    <Button onClick={handleSave} variant="outline">
                        Save Draft
                    </Button>
                    <Button onClick={handleSubmit} variant="default" className="bg-blue-600 hover:bg-blue-700">
                        Submit
                    </Button>
                    <div className="w-px h-8 bg-border mx-2"></div>
                    <Button
                        variant={viewMode === "form" ? "secondary" : "outline"}
                        onClick={() => setViewMode("form")}
                    >
                        Edit Mode
                    </Button>
                    <Button
                        variant={viewMode === "preview" ? "secondary" : "outline"}
                        onClick={() => setViewMode("preview")}
                    >
                        Preview Mode
                    </Button>
                </div>
            </div>

            {viewMode === "form" ? (
                <div className="max-w-4xl mx-auto">
                    <ObjectiveForm
                        employeeData={data}
                        onChange={setData}
                        validationErrors={validationErrors}
                    />
                </div>
            ) : (
                <div className="max-w-4xl mx-auto grid gap-6">
                    {data.projects.map(project => (
                        <div key={project.projectId} className="space-y-4">
                            <h2 className="text-xl font-semibold border-b pb-2">{project.name} (ID: {project.projectId})</h2>
                            {project.objectives.length === 0 ? (
                                <p className="text-muted-foreground italic">No objectives set.</p>
                            ) : (
                                <div className="grid gap-4">
                                    {project.objectives.map(obj => (
                                        <ObjectiveCard
                                            key={obj.objectiveId}
                                            objective={obj}
                                            projectTitle={project.name}
                                            variant="whole-year"
                                        />
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
