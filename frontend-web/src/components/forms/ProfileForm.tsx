"use client";

import { useState, type FormEvent } from "react";
import type { UserProfile } from "@/types/user";

interface ProfileFormProps {
    initialValue: UserProfile;
    onSubmit: (payload: Partial<UserProfile>) => Promise<void>;
}

export default function ProfileForm({ initialValue, onSubmit }: ProfileFormProps) {
    const [form, setForm] = useState<Partial<UserProfile>>(initialValue);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [submitting, setSubmitting] = useState(false);

    function validate(): boolean {
        const newErrors: Record<string, string> = {};

        if (!form.firstName?.trim()) newErrors.firstName = "First name is required";
        if (!form.lastName?.trim()) newErrors.lastName = "Last name is required";
        if (!form.email?.trim()) {
            newErrors.email = "Email is required";
        } else if (!form.email.includes("@") || !form.email.includes(".")) {
            newErrors.email = "Invalid email format";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    }

    function handleChange(field: string, value: string) {
        setForm({ ...form, [field]: value });
        // clear error for this field when user types
        if (errors[field]) {
            setErrors({ ...errors, [field]: "" });
        }
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (!validate()) return;

        setSubmitting(true);
        try {
            await onSubmit(form);
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <form className="form-grid" onSubmit={handleSubmit}>
            <div>
                <label>First Name</label>
                <input value={form.firstName ?? ""} onChange={(e) => handleChange("firstName", e.target.value)} />
                {errors.firstName && <p style={{ color: "var(--color-error, red)", fontSize: "0.85rem" }}>{errors.firstName}</p>}
            </div>

            <div>
                <label>Last Name</label>
                <input value={form.lastName ?? ""} onChange={(e) => handleChange("lastName", e.target.value)} />
                {errors.lastName && <p style={{ color: "var(--color-error, red)", fontSize: "0.85rem" }}>{errors.lastName}</p>}
            </div>

            <div>
                <label>Email</label>
                <input value={form.email ?? ""} onChange={(e) => handleChange("email", e.target.value)} />
                {errors.email && <p style={{ color: "var(--color-error, red)", fontSize: "0.85rem" }}>{errors.email}</p>}
            </div>

            <div>
                <label>Phone</label>
                <input value={form.phone ?? ""} onChange={(e) => handleChange("phone", e.target.value)} />
            </div>

            <div>
                <label>City</label>
                <input value={form.city ?? ""} onChange={(e) => handleChange("city", e.target.value)} />
            </div>

            <div>
                <label>Country</label>
                <input value={form.country ?? ""} onChange={(e) => handleChange("country", e.target.value)} />
            </div>

            <div className="full-span">
                <button className="btn btn-primary" type="submit" disabled={submitting}>
                    {submitting ? "Saving..." : "Save profile changes"}
                </button>
            </div>
        </form>
    );
}
