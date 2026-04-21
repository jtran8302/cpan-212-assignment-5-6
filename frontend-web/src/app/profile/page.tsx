"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import ProtectedRoute from "@/components/guards/ProtectedRoute";
import PageShell from "@/components/layout/PageShell";
import SectionHeader from "@/components/layout/SectionHeader";
import { apiRequest } from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";
import type { User } from "@/types/user";

export default function ProfilePage() {
    const [profile, setProfile] = useState<User | null>(null);
    const { user, logout } = useAuth();
    const router = useRouter();
    const isAdmin = user?.roles.includes("ADMIN");

    useEffect(() => {
        async function load() {
            const response = await apiRequest<User>("/profile/me");
            setProfile(response.data);
        }
        void load();
    }, []);

    async function handleSuspend() {
        const confirmed = window.confirm("Are you sure you want to suspend your account? You will be logged out and unable to log in until an admin reactivates your account.");
        if (!confirmed) return;

        try {
            await apiRequest("/profile/me/suspend", { method: "PUT" });
            logout();
            router.push("/login");
        } catch (err: any) {
            alert(err.message || "Failed to suspend account");
        }
    }

    return (
        <ProtectedRoute>
            <PageShell>
                <SectionHeader
                    title="Profile"
                    subtitle="Comprehensive user identity and business profile data."
                />

                <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
                    <Link href="/profile/edit" className="btn btn-primary">Edit Profile</Link>
                    {!isAdmin && (
                        <button className="btn" style={{ color: "var(--color-error, red)" }} onClick={handleSuspend}>
                            Suspend Account
                        </button>
                    )}
                </div>

                {profile ? (
                    <div className="profile-grid">
                        <div className="panel">
                            <h3>Identity</h3>
                            <p><strong>Username:</strong> {profile.username}</p>
                            <p><strong>Status:</strong> {profile.accountStatus}</p>
                            <p><strong>Roles:</strong> {profile.roles.join(", ")}</p>
                        </div>

                        <div className="panel">
                            <h3>Profile Details</h3>
                            <p><strong>Name:</strong> {profile.profile.firstName} {profile.profile.lastName}</p>
                            <p><strong>Email:</strong> {profile.profile.email}</p>
                            <p><strong>Phone:</strong> {profile.profile.phone || "-"}</p>
                            <p><strong>City:</strong> {profile.profile.city || "-"}</p>
                            <p><strong>Country:</strong> {profile.profile.country || "-"}</p>
                            <p><strong>User Type:</strong> {profile.profile.userType}</p>
                        </div>
                    </div>
                ) : null}
            </PageShell>
        </ProtectedRoute>
    );
}
