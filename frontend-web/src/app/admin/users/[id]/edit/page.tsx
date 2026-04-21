"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import ProtectedRoute from "@/components/guards/ProtectedRoute";
import RoleGuard from "@/components/guards/RoleGuard";
import PageShell from "@/components/layout/PageShell";
import SectionHeader from "@/components/layout/SectionHeader";
import UserForm from "@/components/forms/UserForm";
import { apiRequest } from "@/lib/api";
import type { User } from "@/types/user";

export default function EditUserPage() {
    const params = useParams();
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        async function load() {
            // load all users and find the one we need
            const response = await apiRequest<User[]>("/admin/users");
            const found = response.data.find((u) => u._id === params.id);
            if (found) setUser(found);
        }
        void load();
    }, [params.id]);

    return (
        <ProtectedRoute>
            <RoleGuard allowedRoles={["ADMIN"]}>
                <PageShell>
                    <SectionHeader title="Edit User" subtitle="Update user profile and account details." />
                    {user ? <UserForm initialData={user} isEdit /> : null}
                </PageShell>
            </RoleGuard>
        </ProtectedRoute>
    );
}
