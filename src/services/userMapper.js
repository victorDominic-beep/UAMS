export function mapApiUser(user) {
  const roleKey = user.roles?.[0]?.name
  return {
    ...user,
    // The login response nests the department while /auth/me also exposes
    // departmentId. Preserve the identifier required by department-scoped APIs.
    departmentId: user.departmentId ?? user.department?.id ?? null,
    name: user.fullName,
    initials: (user.fullName || "UAMS")
      .split(/\s+/)
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase(),
    roleKey,
    role: user.roles?.map((role) => role.displayName || role.name).join(", ") || "User",
    departmentName: user.department?.name || "Unassigned",
    departmentCode: user.department?.code || "",
    department: user.department?.name || "Unassigned",
  }
}
