"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ProtectedRoute from "@/components/guards/ProtectedRoute";
import PageShell from "@/components/layout/PageShell";
import SectionHeader from "@/components/layout/SectionHeader";
import ProfileForm from "@/components/forms/ProfileForm";
import { apiRequest } from "@/lib/api";
import type { User, UserProfile } from "@/types/user";

export default function EditProfilePage() {
    const [profile, setProfile] = useState<User | null>(null);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);
    const router = useRouter();

    useEffect(() => {
        async function load() {
            const response = await apiRequest<User>("/profile/me");
            setProfile(response.data);
        }
        void load();
    }, []);

    async function handleSubmit(payload: Partial<UserProfile>) {
        setError("");
        try {
            await apiRequest<User>("/profile/me", {
                method: "PUT",
                body: payload
            });
            setSuccess(true);
            setTimeout(() => router.push("/profile"), 1000);
        } catch (err: any) {
            setError(err.message || "Failed to update profile");
        }
    }

    return (
        <ProtectedRoute>
            <PageShell>
                <SectionHeader
                    title="Edit Profile"
                    subtitle="Maintain your profile details securely."
                />

                {error && <p style={{ color: "var(--color-error, red)", marginBottom: "1rem" }}>{error}</p>}
                {success && <p style={{ color: "green", marginBottom: "1rem" }}>Profile updated successfully! Redirecting...</p>}

                {profile ? <ProfileForm initialValue={profile.profile} onSubmit={handleSubmit} /> : null}
            </PageShell>
        </ProtectedRoute>
    );
}
