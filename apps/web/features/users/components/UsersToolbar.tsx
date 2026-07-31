"use client";

interface Props {
  search: string;
  onSearchChange: (value: string) => void;

  role: string;
  onRoleChange: (value: string) => void;

  status: string;
  onStatusChange: (value: string) => void;
}

export default function UsersToolbar({
  search,
  onSearchChange,
  role,
  onRoleChange,
  status,
  onStatusChange,
}: Props) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border bg-white p-5 md:flex-row">

      <input
        className="h-11 flex-1 rounded-lg border px-4 outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Search name, email or mobile..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      <select
        value={role}
        onChange={(e) => onRoleChange(e.target.value)}
        className="h-11 rounded-lg border px-4"
      >
        <option value="">All Roles</option>
        <option value="SUPER_ADMIN">Admin</option>
        <option value="EMPLOYEE">Agent</option>
        <option value="CUSTOMER">Customer</option>
      </select>

      <select
        value={status}
        onChange={(e) => onStatusChange(e.target.value)}
        className="h-11 rounded-lg border px-4"
      >
        <option value="">All Status</option>
        <option value="ACTIVE">Active</option>
        <option value="INACTIVE">Inactive</option>
        <option value="PENDING">Pending</option>
      </select>

    </div>
  );
}