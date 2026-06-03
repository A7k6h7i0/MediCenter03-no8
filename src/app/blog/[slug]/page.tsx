import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer, EmergencyBar } from "@/components/layout/Footer";
import { blogPosts } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  return { title: post ? `${post.title} | MediCenter` : "Blog | MediCenter" };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      <Header />
      <main className="w-full overflow-x-hidden">
        <section className="relative flex min-h-[220px] w-full max-w-[100vw] items-end overflow-hidden pb-8 sm:min-h-[280px] sm:pb-12">
          <Image src={post.image} alt="" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-mc-dark/75" />
          <div className="relative z-10 mc-container text-white">
            <span className="text-xs font-bold uppercase tracking-wider text-mc-light">
              {post.category}
            </span>
            <h1 className="mt-2 max-w-3xl text-3xl font-light md:text-4xl">{post.title}</h1>
            <time className="mt-3 block text-sm text-white/70">{post.date}</time>
          </div>
        </section>
        <article className="mc-section">
          <div className="mc-container max-w-3xl">
            <p className="text-lg leading-relaxed text-text">{post.excerpt}</p>
            <div className="prose-mt mt-8 space-y-4 text-[15px] leading-relaxed text-text">
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Medicenter
                provides world-class care combining advanced medicine with compassion.
                Our specialists work together to deliver the best outcomes for every patient.
              </p>
              <p>
                Preventive care remains one of the most effective ways to maintain long-term
                health. We encourage regular checkups and open communication with your care team.
              </p>
            </div>
            <Link href="/blog" className="mc-btn-outline mt-10 inline-flex">
              ← Back to Blog
            </Link>
          </div>
        </article>
        <EmergencyBar />
      </main>
      <Footer />
    </>
  );
}
