"use client";

import { 
 useUser,
 useUpdateUserStatus,
 useDeleteUser,
} from "../hooks/useUser";

interface Props {
  userId: string | null;
  onClose: () => void;
}

export default function UserDetailsModal({
  userId,
  onClose,
}: Props) {
  const { data, isLoading } = useUser(userId ?? "");

  const {
    mutate:updateStatus
  } = useUpdateUserStatus();

  const {
    mutate:deleteUser
  } = useDeleteUser();

  if (!userId) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">

        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold">
            User Details
          </h2>

          <button
            onClick={onClose}
            className="text-2xl"
          >
            ×
          </button>
        </div>

        {isLoading ? (
          <p>Loading...</p>
        ) : data ? (
          <div className="space-y-4">

            <Info
              label="Name"
              value={`${data.firstName} ${data.lastName}`}
            />

            <Info
              label="Email"
              value={data.email}
            />

            <Info
              label="Mobile"
              value={data.mobile}
            />

            <Info
              label="Role"
              value={data.role}
            />

            <Info
              label="Status"
              value={data.status}
            />

            <Info
              label="Joined"
              value={new Date(
                data.createdAt,
              ).toLocaleDateString()}
            />


            <div className="flex gap-3 pt-4">

              <button
                onClick={()=>
                  updateStatus({
                    id:data.id,
                    status:
                    data.status==="ACTIVE"
                    ?"INACTIVE"
                    :"ACTIVE"
                  })
                }
                className="rounded-lg bg-blue-600 px-4 py-2 text-white"
              >
                {
                 data.status==="ACTIVE"
                 ?"Deactivate"
                 :"Activate"
                }
              </button>


              <button
                onClick={()=>{
                  if(confirm("Delete user?"))
                  deleteUser(data.id);
                }}
                className="rounded-lg bg-red-600 px-4 py-2 text-white"
              >
                Delete
              </button>

            </div>


          </div>
        ) : (
          <p>User not found.</p>
        )}
      </div>
    </div>
  );
}

function Info({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex justify-between border-b pb-3">
      <span className="font-medium text-slate-500">
        {label}
      </span>

      <span className="font-semibold">
        {value}
      </span>
    </div>
  );
}