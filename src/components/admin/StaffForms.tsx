import { ActionForm, Checkbox, Field, SubmitButton } from "@/components/ui/form";
import { PERMISSIONS } from "@/lib/constants";
import { createStaffAction, updateStaffAction } from "@/app/admin/staff-actions";

function PermissionBoxes({ granted }: { granted?: string[] }) {
  return (
    <fieldset>
      <legend className="mb-3 block text-xs font-extrabold uppercase tracking-widest text-plum-800">
        What they can do
      </legend>
      <div className="grid gap-4 sm:grid-cols-2">
        {PERMISSIONS.map((p) => (
          <Checkbox
            key={p.id}
            name="permissions"
            value={p.id}
            label={p.label}
            hint={p.hint}
            defaultChecked={granted?.includes(p.id)}
          />
        ))}
      </div>
    </fieldset>
  );
}

export function CreateStaffForm() {
  return (
    <ActionForm action={createStaffAction} resetOnSuccess>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="name" label="Full name" required autoComplete="off" />
        <Field name="email" label="Email" type="email" required autoComplete="off" hint="We email them a link to choose a password." />
        <Field name="phone" label="Phone" type="tel" />
        <Field
          name="role"
          label="Access level"
          as="select"
          defaultValue="staff"
          options={[
            { value: "staff", label: "Staff (only what you tick below)" },
            { value: "admin", label: "Administrator (full access, including staff and settings)" },
          ]}
        />
      </div>
      <PermissionBoxes />
      <p className="text-sm font-medium text-ink/55">Ticks only apply to staff. Administrators can do everything.</p>
      <SubmitButton pendingLabel="Adding…">Add team member</SubmitButton>
    </ActionForm>
  );
}

export function EditStaffForm({
  member,
}: {
  member: { id: string; name: string; phone: string; permissions: string[] };
}) {
  return (
    <ActionForm action={updateStaffAction}>
      <input type="hidden" name="id" value={member.id} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="name" label="Full name" required defaultValue={member.name} />
        <Field name="phone" label="Phone" type="tel" defaultValue={member.phone} />
      </div>
      <PermissionBoxes granted={member.permissions} />
      <SubmitButton pendingLabel="Saving…">Save changes</SubmitButton>
    </ActionForm>
  );
}
