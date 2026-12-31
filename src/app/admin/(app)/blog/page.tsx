import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { requirePermission } from "@/lib/auth/dal";
import { connectDB } from "@/lib/db";
import { listPosts } from "@/lib/admin-content";
import { EmptyState, PageHeader, formatDate, td, th } from "@/components/ui";

export const metadata: Metadata = { title: "Blog" };

export default async function AdminBlogPage() {
  await requirePermission("blog");
  await connectDB();
  const posts = await listPosts();

  return (
    <>
      <PageHeader
        title="Blog"
        description="Write articles for the website. Drafts stay hidden until you publish them."
        action={
          <Link
            href="/admin/blog/new"
            className="inline-flex items-center gap-2 bg-plum-800 px-5 py-3 text-xs font-extrabold uppercase tracking-widest text-white hover:bg-plum-600"
          >
            <Plus className="h-4 w-4" /> New post
          </Link>
        }
      />

      {posts.length === 0 ? (
        <EmptyState title="No posts yet" text="Write your first article to get the blog started." />
      ) : (
        <div className="overflow-x-auto border-2 border-plum-800 bg-white">
          <table className="w-full min-w-[40rem]">
            <thead className="border-b-2 border-plum-800 bg-paper">
              <tr>
                <th className={th}>Title</th>
                <th className={th}>Status</th>
                <th className={th}>Published</th>
                <th className={th}>Updated</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-plum-100">
              {posts.map((p) => (
                <tr key={String(p._id)}>
                  <td className={td}>
                    <Link href={`/admin/blog/${p._id}`} className="font-bold text-plum-800 hover:underline">
                      {p.title}
                    </Link>
                    <p className="text-ink/50">/blog/{p.slug}</p>
                  </td>
                  <td className={td}>
                    <span
                      className={`px-2.5 py-1 text-[0.68rem] font-extrabold uppercase tracking-wider ${
                        p.status === "published" ? "bg-emerald-100 text-emerald-900" : "bg-sand text-ink/70"
                      }`}
                    >
                      {p.status === "published" ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className={td}>{p.publishedAt ? formatDate(p.publishedAt) : "-"}</td>
                  <td className={td}>{formatDate(p.updatedAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
