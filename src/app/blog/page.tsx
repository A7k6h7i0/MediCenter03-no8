import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer, EmergencyBar } from "@/components/layout/Footer";
import { PageHero } from "@/components/layout/PageHero";
import { blogPosts } from "@/lib/data";
import { AnimatedSection, AnimatedItem } from "@/components/motion/AnimatedSection";

export const metadata = {
  title: "Blog | MediCenter",
};

export default function BlogPage() {
  return (
    <>
      <Header />
      <main className="w-full overflow-x-hidden">
        <PageHero title="Blog" subtitle="Health news and insights from our specialists" />
        <section className="mc-section">
          <div className="mc-container">
            <AnimatedSection stagger className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {blogPosts.map((post) => (
                <AnimatedItem key={post.slug}>
                  <article className="group overflow-hidden bg-white shadow-card">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute left-4 top-4 bg-mc-blue px-3 py-1 text-xs font-bold uppercase text-white">
                        {post.category}
                      </span>
                    </div>
                    <div className="p-6">
                      <time className="text-xs uppercase tracking-wide text-text-muted">
                        {post.date}
                      </time>
                      <h3 className="mt-2 text-lg font-semibold text-text-heading group-hover:text-mc-blue">
                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-text">
                        {post.excerpt}
                      </p>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="mt-4 inline-block text-xs font-bold uppercase tracking-wider text-mc-blue hover:underline"
                      >
                        Read More →
                      </Link>
                    </div>
                  </article>
                </AnimatedItem>
              ))}
            </AnimatedSection>
          </div>
        </section>
        <EmergencyBar />
      </main>
      <Footer />
    </>
  );
}
