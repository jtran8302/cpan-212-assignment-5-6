"use client";

import { useState, useEffect, type FormEvent } from "react";

interface RoleAssignmentFormProps {
    availableRoles: string[];
    currentRoles: string[];
    onSubmit: (roles: string[]) => Promise<void>;
}

export default function RoleAssignmentForm({
    availableRoles,
    currentRoles,
    onSubmit
}: RoleAssignmentFormProps) {
    const [selectedRoles, setSelectedRoles] = useState<string[]>(currentRoles);
    const [saving, setSaving] = useState(false);
    const [feedback, setFeedback] = useState("");

    // reset selected roles when switching user
    useEffect(() => {
        setSelectedRoles(currentRoles);
    }, [currentRoles.join(",")]);

    function toggleRole(role: string) {
        setSelectedRoles((prev) =>
            prev.includes(role) ? prev.filter((item) => item !== role) : [...prev, role]
        );
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setSaving(true);
        setFeedback("");
        try {
            await onSubmit(selectedRoles);
            setFeedback("Roles updated successfully");
        } catch (err: any) {
            setFeedback(err.message || "Failed to update roles");
        } finally {
            setSaving(false);
        }
    }

    return (
        <form onSubmit={handleSubmit} className="form-grid">
            <div className="full-span">
                <label>Assigned Roles</label>
                <div className="checkbox-grid">
                    {availableRoles.map((role) => (
                        <label key={role} className="checkbox-card">
                            <input
                                type="checkbox"
                                checked={selectedRoles.includes(role)}
                                onChange={() => toggleRole(role)}
                            />
                            <span>{role}</span>
                        </label>
                    ))}
                </div>
            </div>

            {feedback && <div className="full-span"><p>{feedback}</p></div>}

            <div className="full-span">
                <button className="btn btn-primary" type="submit" disabled={saving}>
                    {saving ? "Saving..." : "Update roles"}
                </button>
            </div>
        </form>
    );
}