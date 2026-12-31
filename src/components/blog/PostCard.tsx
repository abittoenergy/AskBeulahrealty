import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PublicPost } from "@/lib/content";

export function formatPostDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Africa/Lagos",
  });
}

export function PostCard({ post }: { post: PublicPost }) {
  return (
    <article className="group flex h-full flex-col border-2 border-plum-800 bg-white transition-transform hover:-translate-y-1">
      <Link href={`/blog/${post.slug}`} className="flex flex-1 flex-col">
        <div className="aspect-[16/9] overflow-hidden border-b-2 border-plum-800 bg-plum-800">
          {post.coverImage ? (
            // eslint-disable-next-line @next/next/no-img-element -- editors paste links from any site
            <img src={post.coverImage} alt="" loading="lazy" className="h-full w-full object-cover" />
          ) : (
            <div className="grid h-full place-items-center text-5xl font-black text-gold-400/80" aria-hidden>
              A
            </div>
          )}
        </div>
        <div className="flex flex-1 flex-col p-6">
          <p className="text-xs font-extrabold uppercase tracking-widest text-plum-600">{formatPostDate(post.publishedAt)}</p>
          <h3 className="mt-3 text-xl font-black uppercase leading-tight tracking-tight text-plum-800">{post.title}</h3>
          {post.excerpt && <p className="mt-3 font-medium leading-relaxed text-ink/70">{post.excerpt}</p>}
          <span className="mt-auto inline-flex items-center gap-2 pt-6 text-xs font-extrabold uppercase tracking-widest text-plum-700 group-hover:text-plum-500">
            Read article <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </Link>
    </article>
  );
}
