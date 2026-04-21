// pulls role name strings from the user's roles array
// user.roles can be populated objects [{_id: ..., name: "ADMIN"}] or plain strings ["ADMIN"]
// this normalizes both cases to just ["ADMIN", "CUSTOMER", ...]
export function getUserRoleNames(user) {
    if (!user || !user.roles) return [];
    return user.roles.map((r) =>
        typeof r === "object" && r.name ? r.name : String(r)
    );
}
