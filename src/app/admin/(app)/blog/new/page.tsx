import type { Metadata } from "next";
import Link from "next/link";
import { requirePermission } from "@/lib/auth/dal";
import { Card, PageHeader } from "@/components/ui";
import { PostForm } from "@/components/admin/PostForm";

export const metadata: Metadata = { title: "New post" };

export default async function NewPostPage() {
  await requirePermission("blog");
  return (
    <>
      <PageHeader
        title="New post"
        action={
          <Link href="/admin/blog" className="text-xs font-extrabold uppercase tracking-widest text-plum-700 hover:underline">
            ← All posts
          </Link>
        }
      />
      <Card className="max-w-3xl">
        <PostForm />
      </Card>
    </>
  );
}
