import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { FloatingWhatsApp, Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Article } from "@/components/blog/Article";
import { formatPostDate } from "@/components/blog/PostCard";
import { getPublishedPost } from "@/lib/content";
import { SITE, whatsappLink } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPost(slug);
  if (!post) return { title: "Article not found" };
  return {
    title: post.title,
    description: post.excerpt || undefined,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt || undefined,
      publishedTime: post.publishedAt,
      images: post.coverImage ? [post.coverImage] : undefined,
    },
  };
}

export default function PostPage({ params }: PageProps<"/blog/[slug]">) {
  return (
    <>
      <Header home="/" />
      <main>
        <Suspense fallback={<PostSkeleton />}>
          <PostBody params={params} />
        </Suspense>
      </main>
      <Footer home="/" />
      <FloatingWhatsApp />
    </>
  );
}

async function PostBody({ params }: { params: PageProps<"/blog/[slug]">["params"] }) {
  const { slug } = await params;
  const post = await getPublishedPost(slug);
  if (!post) notFound();

  return (
    <>
      <section className="bg-plum-900 pb-14 pt-32 text-white sm:pb-20 sm:pt-40">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-gold-400 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" /> All articles
          </Link>
          <h1 className="mt-8 text-4xl font-black uppercase leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
            {post.title}
          </h1>
          <p className="mt-6 text-sm font-bold uppercase tracking-widest text-white/60">
            {formatPostDate(post.publishedAt)}
            {post.author && <> · {post.author}</>}
          </p>
        </div>
      </section>

      <article className="bg-paper py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          {post.coverImage && (
            // eslint-disable-next-line @next/next/no-img-element -- editors paste links from any site
            <img src={post.coverImage} alt="" className="mb-12 w-full border-2 border-plum-800 object-cover" />
          )}
          <Article content={post.content} />

          <aside className="stamp mt-16 border-2 border-plum-950 bg-plum-800 p-8 text-white">
            <p className="text-xl font-black uppercase tracking-tight">Have a question about buying?</p>
            <p className="mt-2 font-medium text-white/75">Message us and a real person will answer.</p>
            <a
              href={whatsappLink(`Hello AskBeulah Realty, I just read "${post.title}" and have a question.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block bg-gold-400 px-6 py-3.5 text-sm font-extrabold uppercase tracking-widest text-plum-950 hover:bg-gold-300"
            >
              Chat on WhatsApp
            </a>
            <p className="mt-4 text-sm font-semibold text-white/60">or call {SITE.phoneDisplay}</p>
          </aside>
        </div>
      </article>
    </>
  );
}

function PostSkeleton() {
  return (
    <div className="bg-plum-900 pb-20 pt-40" aria-busy="true">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="h-4 w-28 animate-pulse bg-plum-700" />
        <div className="mt-8 h-14 w-full animate-pulse bg-plum-700" />
        <div className="mt-4 h-14 w-2/3 animate-pulse bg-plum-700" />
      </div>
    </div>
  );
}
