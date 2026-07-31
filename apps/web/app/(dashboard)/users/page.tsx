"use client";

import { useMemo, useState } from "react";

import UsersTable from "@/features/users/components/UsersTable";
import UsersToolbar from "@/features/users/components/UsersToolbar";
import UserDetailsModal from "@/features/users/components/UserDetailsModal";
import CreateEmployeeModal from "@/features/users/components/CreateEmployeeModal";

import { useUsers } from "@/features/users/hooks/useUsers";

import { getErrorMessage } from "@/lib/errors";

export default function UsersPage() {
  const {
    data,
    isLoading,
    isError,
    error,
  } = useUsers();

  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");

  const [selectedUser, setSelectedUser] =
    useState<string | null>(null);

  const [showCreate,setShowCreate]=useState(false);

  const users = useMemo(() => {
    if (!data) return [];

    return data.filter((user:any)=> {
      const matchesSearch =
        `${user.firstName} ${user.lastName}`
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        user.email
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        (user.mobile || "").includes(search);

      const matchesRole =
        !role || user.role === role;

      const matchesStatus =
        !status || user.status === status;

      return (
        matchesSearch &&
        matchesRole &&
        matchesStatus
      );
    });
  }, [
    data,
    search,
    role,
    status,
  ]);

  if (isLoading) {
    return (
      <div className="p-8">
        Loading users...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-8 text-red-500">
        {getErrorMessage(error)}
      </div>
    );
  }

  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-3xl font-bold">
          Users
        </h1>

        <p className="mt-2 text-slate-500">
          Manage registered users
        </p>

        <button
          onClick={()=>setShowCreate(true)}
          className="mt-4 rounded-lg bg-black px-5 py-3 text-white"
        >
          + Add Employee
        </button>
      </div>

      <UsersToolbar
        search={search}
        onSearchChange={setSearch}
        role={role}
        onRoleChange={setRole}
        status={status}
        onStatusChange={setStatus}
      />

      <UsersTable
        users={users}
        onSelect={setSelectedUser}
      />

      <UserDetailsModal
        userId={selectedUser}
        onClose={() => setSelectedUser(null)}
      />

      {showCreate && (
        <CreateEmployeeModal
          onClose={()=>setShowCreate(false)}
        />
      )}

    </div>
  );
}