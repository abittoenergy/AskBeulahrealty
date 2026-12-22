import { setConsultantStatusAction } from "@/app/admin/actions";
import type { UserStatus } from "@/lib/constants";

const base = "px-3 py-2 text-[0.68rem] font-extrabold uppercase tracking-widest transition-colors";

/** Approve / suspend / reactivate buttons. Plain server-action forms, no client JS needed. */
export function ConsultantActions({ id, status }: { id: string; status: UserStatus }) {
  if (status === "unverified") {
    return <span className="text-xs font-medium text-ink/45">Waiting for email confirmation</span>;
  }
  const next = status === "active" ? "suspended" : "active";
  const label = status === "pending_approval" ? "Approve" : status === "active" ? "Suspend" : "Reactivate";
  const tone =
    status === "active"
      ? "border-2 border-red-700 text-red-700 hover:bg-red-700 hover:text-white"
      : "bg-plum-800 text-white hover:bg-plum-600";
  return (
    <form action={setConsultantStatusAction}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="status" value={next} />
      <button className={`${base} ${tone}`}>{label}</button>
    </form>
  );
}
