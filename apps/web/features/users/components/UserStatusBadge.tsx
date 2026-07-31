interface Props {
  status: string;
}

const styles: Record<string, string> = {
  ACTIVE:
    "bg-green-100 text-green-700 border-green-200",

  INACTIVE:
    "bg-red-100 text-red-700 border-red-200",

  PENDING:
    "bg-yellow-100 text-yellow-700 border-yellow-200",
};

export default function UserStatusBadge({
  status,
}: Props) {
  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${
        styles[status] ??
        "bg-slate-100 text-slate-700 border-slate-200"
      }`}
    >
      {status}
    </span>
  );
}