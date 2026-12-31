import type { Metadata } from "next";
import { Star } from "lucide-react";
import { requirePermission } from "@/lib/auth/dal";
import { connectDB } from "@/lib/db";
import { ensureFeedbackSeeded, listTestimonials } from "@/lib/admin-content";
import { Card, EmptyState, PageHeader } from "@/components/ui";
import { TestimonialForm } from "@/components/admin/TestimonialForm";
import { ConfirmButton, dangerButton } from "@/components/admin/ConfirmButton";
import { deleteTestimonialAction } from "../../content-actions";

export const metadata: Metadata = { title: "Client feedback" };

export default async function FeedbackPage() {
  await requirePermission("feedback");
  await connectDB();
  await ensureFeedbackSeeded();
  const items = await listTestimonials();

  return (
    <>
      <PageHeader
        title="Client feedback"
        description="What clients say about AskBeulah Realty, shown in the Feedback section of the website. Changes go live straight away."
      />

      <div className="space-y-8">
        <Card title="Add feedback">
          <TestimonialForm />
        </Card>

        <div>
          <h2 className="mb-4 text-sm font-extrabold uppercase tracking-widest text-plum-800">
            All feedback ({items.length})
          </h2>
          {items.length === 0 ? (
            <EmptyState title="No feedback yet" text="Add some above. Until you do, the website hides the Feedback section." />
          ) : (
            <ul className="space-y-4">
              {items.map((t) => (
                <li key={String(t._id)}>
                  <details className="group border-2 border-plum-800 bg-white">
                    <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-3 px-5 py-4 [&::-webkit-details-marker]:hidden">
                      <span className="min-w-0">
                        <span className="flex flex-wrap items-center gap-3">
                          <span className="font-black uppercase tracking-tight text-plum-800">{t.name}</span>
                          <span className="flex text-gold-500" aria-label={`${t.rating} stars`}>
                            {Array.from({ length: t.rating ?? 5 }).map((_, i) => (
                              <Star key={i} className="h-4 w-4 fill-current" />
                            ))}
                          </span>
                          {!t.published && (
                            <span className="bg-sand px-2 py-0.5 text-[0.65rem] font-extrabold uppercase tracking-wider text-ink/70">Hidden</span>
                          )}
                        </span>
                        <span className="mt-1 line-clamp-1 block text-sm font-medium text-ink/60">{t.quote}</span>
                      </span>
                      <span className="text-xs font-extrabold uppercase tracking-widest text-plum-600 group-open:hidden">Edit</span>
                      <span className="hidden text-xs font-extrabold uppercase tracking-widest text-plum-600 group-open:inline">Close</span>
                    </summary>
                    <div className="border-t-2 border-plum-800 p-5">
                      <TestimonialForm
                        item={{
                          id: String(t._id),
                          name: t.name,
                          role: t.role ?? "",
                          quote: t.quote,
                          rating: t.rating ?? 5,
                          published: t.published !== false,
                          order: t.order ?? 0,
                        }}
                      />
                      <div className="mt-6 border-t border-plum-100 pt-5">
                        <ConfirmButton
                          action={deleteTestimonialAction}
                          id={String(t._id)}
                          message={`Delete the feedback from ${t.name}?`}
                          className={dangerButton}
                        >
                          Delete feedback
                        </ConfirmButton>
                      </div>
                    </div>
                  </details>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  );
}
