import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PublicPost } from "@/lib/content";
import { Reveal } from "./Reveal";
import { PostCard } from "./blog/PostCard";

export function BlogPreview({ posts }: { posts: PublicPost[] }) {
  if (posts.length === 0) return null;
  return (
    <section id="blog" className="bg-sand py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="flex items-center gap-4 text-xs font-extrabold uppercase tracking-[0.25em] text-plum-600">
              <span className="h-[3px] w-10 bg-gold-400" />
              From the blog
            </p>
            <h2 className="mt-6 text-4xl font-black uppercase leading-[1.02] tracking-tight text-plum-800 sm:text-5xl lg:text-6xl">
              Read before you <span className="marker">buy</span>.
            </h2>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-plum-700 hover:text-plum-500"
          >
            All articles <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>

        <ul className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p, i) => (
            <Reveal as="li" key={p.id} delay={i * 80}>
              <PostCard post={p} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
