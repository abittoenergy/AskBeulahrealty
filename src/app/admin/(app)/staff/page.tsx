import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth/dal";
import { connectDB } from "@/lib/db";
import { User } from "@/lib/models/User";
import { PERMISSIONS } from "@/lib/constants";
import { Card, PageHeader, formatDate } from "@/components/ui";
import { CreateStaffForm, EditStaffForm } from "@/components/admin/StaffForms";
import { ConfirmButton, dangerButton } from "@/components/admin/ConfirmButton";
import { deleteStaffAction, resendStaffInviteAction, setStaffStatusAction } from "../../staff-actions";

export const metadata: Metadata = { title: "Staff" };

const secondary =
  "inline-flex items-center gap-2 border-2 border-plum-800 px-4 py-2.5 text-xs font-extrabold uppercase tracking-widest text-plum-800 transition-colors hover:bg-plum-800 hover:text-white";

export default async function StaffPage() {
  const me = await requireAdmin();
  await connectDB();
  const team = await User.find({ role: { $in: ["admin", "staff"] } })
    .select("+resetTokenExpires")
    .sort({ role: 1, createdAt: 1 })
    .lean();
  const labelFor = (id: string) => PERMISSIONS.find((p) => p.id === id)?.label ?? id;

  return (
    <>
      <PageHeader
        title="Staff"
        description="Give your team their own dashboard logins and choose what each person can do."
      />

      <div className="space-y-8">
        <Card title="Add a team member">
          <CreateStaffForm />
        </Card>

        <div>
          <h2 className="mb-4 text-sm font-extrabold uppercase tracking-widest text-plum-800">
            Team ({team.length})
          </h2>
          <ul className="space-y-4">
            {team.map((m) => {
              const id = String(m._id);
              const isAdmin = m.role === "admin";
              const isMe = id === me.id;
              const invitePending = Boolean(m.resetTokenExpires && m.resetTokenExpires > new Date() && !m.lastLoginAt);
              return (
                <li key={id}>
                  <details className="group border-2 border-plum-800 bg-white">
                    <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-3 px-5 py-4 [&::-webkit-details-marker]:hidden">
                      <span className="min-w-0">
                        <span className="flex flex-wrap items-center gap-3">
                          <span className="font-black uppercase tracking-tight text-plum-800">{m.name}</span>
                          <span
                            className={`px-2 py-0.5 text-[0.65rem] font-extrabold uppercase tracking-wider ${
                              isAdmin ? "bg-gold-400 text-plum-950" : "bg-plum-100 text-plum-800"
                            }`}
                          >
                            {isAdmin ? "Administrator" : "Staff"}
                          </span>
                          {m.status === "suspended" && (
                            <span className="bg-red-100 px-2 py-0.5 text-[0.65rem] font-extrabold uppercase tracking-wider text-red-800">Suspended</span>
                          )}
                          {invitePending && (
                            <span className="bg-amber-100 px-2 py-0.5 text-[0.65rem] font-extrabold uppercase tracking-wider text-amber-900">Invite pending</span>
                          )}
                          {isMe && <span className="text-xs font-bold text-ink/50">(you)</span>}
                        </span>
                        <span className="mt-1 block text-sm font-medium text-ink/60">
                          {m.email} · {isAdmin ? "Full access" : (m.permissions ?? []).map(labelFor).join(", ") || "No access yet"}
                        </span>
                      </span>
                      {!isAdmin && (
                        <>
                          <span className="text-xs font-extrabold uppercase tracking-widest text-plum-600 group-open:hidden">Manage</span>
                          <span className="hidden text-xs font-extrabold uppercase tracking-widest text-plum-600 group-open:inline">Close</span>
                        </>
                      )}
                    </summary>

                    <div className="space-y-6 border-t-2 border-plum-800 p-5">
                      {isAdmin ? (
                        <p className="text-sm font-medium text-ink/65">
                          Administrators have full access. Added {formatDate(m.createdAt)}.
                        </p>
                      ) : (
                        <>
                          <EditStaffForm
                            member={{ id, name: m.name, phone: m.phone ?? "", permissions: m.permissions ?? [] }}
                          />
                          <div className="flex flex-wrap gap-3 border-t border-plum-100 pt-5">
                            <ConfirmButton
                              action={resendStaffInviteAction}
                              id={id}
                              message={`Email ${m.name} a new link to choose a password?`}
                              className={secondary}
                            >
                              Send password link
                            </ConfirmButton>
                            {m.status === "suspended" ? (
                              <ConfirmButton
                                action={setStaffStatusAction}
                                id={id}
                                fields={{ status: "active" }}
                                message={`Let ${m.name} log in again?`}
                                className={secondary}
                              >
                                Reactivate
                              </ConfirmButton>
                            ) : (
                              <ConfirmButton
                                action={setStaffStatusAction}
                                id={id}
                                fields={{ status: "suspended" }}
                                message={`Suspend ${m.name}? They will be locked out straight away.`}
                                className={secondary}
                              >
                                Suspend
                              </ConfirmButton>
                            )}
                            <ConfirmButton
                              action={deleteStaffAction}
                              id={id}
                              message={`Permanently remove ${m.name}? This cannot be undone.`}
                              className={dangerButton}
                            >
                              Remove
                            </ConfirmButton>
                          </div>
                        </>
                      )}
                    </div>
                  </details>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </>
  );
}
