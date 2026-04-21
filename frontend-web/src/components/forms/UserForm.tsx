"use client";

import { useState, type FormEvent } from "react";
import { createUser, updateUser } from "@/lib/api";
import { useRouter } from "next/navigation";

interface UserFormProps {
    initialData?: any;
    isEdit?: boolean;
}

const roleOptions = [
    "ADMIN",
    "AGENT",
    "CUSTOMER",
    "UNDERWRITER",
    "CLAIMS_ADJUSTER"
];

export default function UserForm({ initialData, isEdit = false }: UserFormProps) {
    const router = useRouter();
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const [form, setForm] = useState({
        username: initialData?.username || "",
        password: "",
        firstName: initialData?.profile?.firstName || "",
        lastName: initialData?.profile?.lastName || "",
        email: initialData?.profile?.email || "",
        phone: initialData?.profile?.phone || "",
        city: initialData?.profile?.city || "",
        country: initialData?.profile?.country || "",
        userType: initialData?.profile?.userType || "CUSTOMER",
        roles: initialData?.roles || [],
        accountStatus: initialData?.accountStatus || "ACTIVE"
    });

    function toggleRole(role: string) {
        setForm((prev) => ({
            ...prev,
            roles: prev.roles.includes(role)
                ? prev.roles.filter((r: string) => r !== role)
                : [...prev.roles, role]
        }));
    }

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setError("");
        setSubmitting(true);

        try {
            if (isEdit) {
                await updateUser(initialData._id, form);
            } else {
                await createUser(form);
            }
            router.push("/admin/users");
        } catch (err: any) {
            setError(err.message || "Failed to save user");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <form className="form-grid" onSubmit={handleSubmit}>
            {error && <div className="full-span"><p style={{ color: "var(--color-error, red)" }}>{error}</p></div>}

            {!isEdit && (
                <div>
                    <label>Username</label>
                    <input value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} required />
                </div>
            )}

            {!isEdit && (
                <div>
                    <label>Password</label>
                    <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
                </div>
            )}

            <div>
                <label>First Name</label>
                <input value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} required />
            </div>

            <div>
                <label>Last Name</label>
                <input value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} required />
            </div>

            <div>
                <label>Email</label>
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            </div>

            <div>
                <label>Phone</label>
                <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>

            <div>
                <label>City</label>
                <input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
            </div>

            <div>
                <label>Country</label>
                <input value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} />
            </div>

            <div>
                <label>User Type</label>
                <select value={form.userType} onChange={(e) => setForm({ ...form, userType: e.target.value })}>
                    <option value="CUSTOMER">Customer</option>
                    <option value="INTERNAL">Internal</option>
                </select>
            </div>

            <div>
                <label>Status</label>
                <select value={form.accountStatus} onChange={(e) => setForm({ ...form, accountStatus: e.target.value })}>
                    <option value="ACTIVE">Active</option>
                    <option value="INACTIVE">Inactive</option>
                    <option value="SUSPENDED">Suspended</option>
                </select>
            </div>

            <div className="full-span">
                <label>Roles</label>
                <div className="checkbox-grid">
                    {roleOptions.map((role) => (
                        <label key={role} className="checkbox-card">
                            <input type="checkbox" checked={form.roles.includes(role)} onChange={() => toggleRole(role)} />
                            <span>{role}</span>
                        </label>
                    ))}
                </div>
            </div>

            <div className="full-span" style={{ display: "flex", gap: "0.5rem" }}>
                <button type="button" className="btn" onClick={() => router.back()}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                    {submitting ? "Saving..." : isEdit ? "Update User" : "Create User"}
                </button>
            </div>
        </form>
    );
}
