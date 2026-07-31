"use client";

import type { User } from "../types";
import UserStatusBadge from "./UserStatusBadge";

interface Props {
  users: User[];
  onSelect: (id: string) => void;
}

export default function UsersTable({
  users,
  onSelect,
}: Props) {
  return (
    <div className="overflow-hidden rounded-2xl border bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full">

          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold">
                Name
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold">
                Email
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold">
                Mobile
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold">
                Role
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold">
                Status
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {users.map((user:any)=> (
              <tr
                key={user.id}
                onClick={() => onSelect(user.id)}
                className="cursor-pointer border-t transition hover:bg-slate-50"
              >
                <td className="px-6 py-4 font-medium">
                  {user.firstName} {user.lastName}
                </td>

                <td className="px-6 py-4">
                  {user.email}
                </td>

                <td className="px-6 py-4">
                  {user.mobile}
                </td>

                <td className="px-6 py-4">
                  {user.role}
                </td>

                <td className="px-6 py-4">
                  <UserStatusBadge status={user.status} />
                </td>

                <td className="px-6 py-4">
                  <button
                    onClick={(e)=>{
                      e.stopPropagation();
                      onSelect(user.id);
                    }}
                    className="rounded-lg bg-black px-3 py-2 text-sm text-white"
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}