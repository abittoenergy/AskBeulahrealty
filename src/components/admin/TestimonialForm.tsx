import { ActionForm, Checkbox, Field, SubmitButton } from "@/components/ui/form";
import { saveTestimonialAction } from "@/app/admin/content-actions";

export type TestimonialFormValues = {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  published: boolean;
  order: number;
};

export function TestimonialForm({ item }: { item?: TestimonialFormValues }) {
  return (
    <ActionForm action={saveTestimonialAction} resetOnSuccess={!item}>
      {item && <input type="hidden" name="id" value={item.id} />}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="name" label="Client's name" required defaultValue={item?.name} maxLength={80} />
        <Field name="role" label="Description" defaultValue={item?.role} maxLength={80} placeholder="e.g. Estate buyer, Port Harcourt" />
      </div>
      <Field name="quote" label="Their feedback" as="textarea" rows={5} required defaultValue={item?.quote} maxLength={800} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          name="rating"
          label="Stars"
          as="select"
          defaultValue={String(item?.rating ?? 5)}
          options={[5, 4, 3, 2, 1].map((n) => ({ value: String(n), label: `${n} ${n === 1 ? "star" : "stars"}` }))}
        />
        <Field name="order" label="Position" type="number" min={0} step={1} defaultValue={String(item?.order ?? 0)} hint="Lower numbers appear first." />
      </div>
      <Checkbox name="published" label="Show on the website" hint="Untick to keep it saved but hidden." defaultChecked={item ? item.published : true} />
      <SubmitButton pendingLabel="Saving…">{item ? "Save feedback" : "Add feedback"}</SubmitButton>
    </ActionForm>
  );
}
