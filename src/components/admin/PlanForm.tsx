import { ActionForm, Checkbox, Field, SubmitButton } from "@/components/ui/form";
import { savePlanAction } from "@/app/admin/content-actions";

export type PlanFormValues = {
  id: string;
  label: string;
  price: string;
  note: string;
  tag: string;
  features: string[];
  featured: boolean;
  active: boolean;
  order: number;
};

export function PlanForm({ plan }: { plan?: PlanFormValues }) {
  return (
    <ActionForm action={savePlanAction} resetOnSuccess={!plan}>
      {plan && <input type="hidden" name="id" value={plan.id} />}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="label" label="Plan name" required defaultValue={plan?.label} placeholder="e.g. 6 Months" maxLength={60} />
        <Field name="price" label="Price" required defaultValue={plan?.price} placeholder="e.g. ₦47M" maxLength={30} hint="Shown exactly as you type it." />
      </div>
      <Field
        name="note"
        label="Short description"
        as="textarea"
        rows={2}
        defaultValue={plan?.note}
        maxLength={300}
        placeholder="Half a year to settle up, for ₦2M more than the 3-month price."
      />
      <Field
        name="features"
        label="What's included"
        as="textarea"
        rows={4}
        defaultValue={plan?.features.join("\n")}
        placeholder={"Estate infrastructure included\nNecessary documentation"}
        hint="One feature per line. Each gets a tick on the plan card."
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="tag" label="Badge" defaultValue={plan?.tag} maxLength={30} placeholder="e.g. Lowest price" hint="A small gold label above the card." />
        <Field name="order" label="Position" type="number" min={0} step={1} defaultValue={String(plan?.order ?? 0)} hint="Lower numbers appear first." />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Checkbox name="featured" label="Highlight this plan" hint="Shown as the dark, featured card." defaultChecked={plan?.featured} />
        <Checkbox name="active" label="Show on the website" hint="Untick to hide it without deleting." defaultChecked={plan ? plan.active : true} />
      </div>
      <SubmitButton pendingLabel="Saving…">{plan ? "Save plan" : "Add plan"}</SubmitButton>
    </ActionForm>
  );
}
