"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/guards/ProtectedRoute";
import RoleGuard from "@/components/guards/RoleGuard";
import PageShell from "@/components/layout/PageShell";
import SectionHeader from "@/components/layout/SectionHeader";
import { apiRequest } from "@/lib/api";
import type { User } from "@/types/user";

export default function AdminAccountStatusPage() {
    const [users, setUsers] = useState<User[]>([]);
    const [statusMap, setStatusMap] = useState<Record<string, string>>({});
    const [feedback, setFeedback] = useState("");

    useEffect(() => {
        loadUsers();
    }, []);

    async function loadUsers() {
        const response = await apiRequest<User[]>("/admin/users");
        setUsers(response.data);
        // initialize status map with current values
        const map: Record<string, string> = {};
        response.data.forEach((u) => { map[u._id] = u.accountStatus; });
        setStatusMap(map);
    }

    async function handleStatusChange(userId: string) {
        setFeedback("");
        try {
            await apiRequest(`/admin/users/${userId}/status`, {
                method: "PUT",
                body: { accountStatus: statusMap[userId] }
            });
            setFeedback("Status updated");
            await loadUsers();
        } catch (err: any) {
            setFeedback(err.message || "Failed to update status");
        }
    }

    return (
        <ProtectedRoute>
            <RoleGuard allowedRoles={["ADMIN"]}>
                <PageShell>
                    <SectionHeader title="Account Status" subtitle="Manage user account activation and suspension." />
                    {feedback && <p style={{ marginBottom: "1rem" }}>{feedback}</p>}
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Username</th>
                                <th>Full Name</th>
                                <th>Current Status</th>
                                <th>Change To</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user) => (
                                <tr key={user._id}>
                                    <td>{user.username}</td>
                                    <td>{user.profile.firstName} {user.profile.lastName}</td>
                                    <td>{user.accountStatus}</td>
                                    <td>
                                        <select
                                            value={statusMap[user._id] || user.accountStatus}
                                            onChange={(e) => setStatusMap({ ...statusMap, [user._id]: e.target.value })}
                                        >
                                            <option value="ACTIVE">ACTIVE</option>
                                            <option value="INACTIVE">INACTIVE</option>
                                            <option value="SUSPENDED">SUSPENDED</option>
                                        </select>
                                    </td>
                                    <td>
                                        <button className="btn btn-small" onClick={() => handleStatusChange(user._id)}>
                                            Save
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </PageShell>
            </RoleGuard>
        </ProtectedRoute>
    );
}
