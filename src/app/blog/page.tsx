import type { Metadata } from "next";
import { FloatingWhatsApp, Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PostCard } from "@/components/blog/PostCard";
import { getPublishedPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blog",
  description: "Guides and news on buying land and property in Port Harcourt and Abuja, from AskBeulah Realty.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  const posts = await getPublishedPosts();
  return (
    <>
      <Header home="/" />
      <main>
        <section className="bg-plum-900 pb-16 pt-32 text-white sm:pb-20 sm:pt-40">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <p className="flex items-center gap-4 text-xs font-extrabold uppercase tracking-[0.25em] text-gold-400">
              <span className="h-[3px] w-10 bg-gold-400" />
              The blog
            </p>
            <h1 className="mt-6 text-5xl font-black uppercase leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
              Property, <span className="text-gold-400">explained</span>.
            </h1>
            <p className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-white/75">
              Straight answers on buying land and property, from the AskBeulah Realty team.
            </p>
          </div>
        </section>

        <section className="bg-sand py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            {posts.length === 0 ? (
              <div className="border-2 border-dashed border-plum-800/40 bg-white/50 p-12 text-center">
                <p className="text-xl font-black uppercase tracking-tight text-plum-800">Articles are on the way</p>
                <p className="mt-2 font-medium text-ink/65">Check back soon, or message us on WhatsApp with any question.</p>
              </div>
            ) : (
              <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {posts.map((p) => (
                  <li key={p.id}>
                    <PostCard post={p} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </main>
      <Footer home="/" />
      <FloatingWhatsApp />
    </>
  );
}
