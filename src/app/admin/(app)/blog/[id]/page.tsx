import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requirePermission } from "@/lib/auth/dal";
import { connectDB } from "@/lib/db";
import { Post } from "@/lib/models/Post";
import { objectId } from "@/lib/validation";
import { Card, PageHeader } from "@/components/ui";
import { PostForm } from "@/components/admin/PostForm";
import { ConfirmButton, dangerButton } from "@/components/admin/ConfirmButton";
import { deletePostAction } from "../../../content-actions";

export const metadata: Metadata = { title: "Edit post" };

export default async function EditPostPage({ params, searchParams }: PageProps<"/admin/blog/[id]">) {
  await requirePermission("blog");
  const { id } = await params;
  const sp = await searchParams;
  if (!objectId.safeParse(id).success) notFound();

  await connectDB();
  const post = await Post.findById(id).lean();
  if (!post) notFound();

  return (
    <>
      <PageHeader
        title="Edit post"
        action={
          <div className="flex flex-wrap items-center gap-5">
            {post.status === "published" && (
              <Link href={`/blog/${post.slug}`} target="_blank" className="text-xs font-extrabold uppercase tracking-widest text-plum-700 hover:underline">
                View live ↗
              </Link>
            )}
            <Link href="/admin/blog" className="text-xs font-extrabold uppercase tracking-widest text-plum-700 hover:underline">
              ← All posts
            </Link>
          </div>
        }
      />
      {sp.created && (
        <p role="status" className="mb-6 max-w-3xl border-2 border-emerald-700 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900">
          Post created.
        </p>
      )}
      <Card className="max-w-3xl">
        <PostForm
          post={{
            id: String(post._id),
            title: post.title,
            slug: post.slug,
            excerpt: post.excerpt ?? "",
            content: post.content,
            coverImage: post.coverImage ?? "",
            author: post.author ?? "",
            status: post.status as "draft" | "published",
          }}
        />
        <div className="mt-8 border-t border-plum-100 pt-6">
          <ConfirmButton
            action={deletePostAction}
            id={String(post._id)}
            message={`Delete "${post.title}"? This cannot be undone.`}
            className={dangerButton}
          >
            Delete post
          </ConfirmButton>
        </div>
      </Card>
    </>
  );
}
