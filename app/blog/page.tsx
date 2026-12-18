import type { Metadata } from "next";

import BlogCard from "@/components/BlogCard";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import blogPosts from "@/data/blog-posts.json";

export const metadata: Metadata = {
  title: "Blog: Websites, Pricing and Social Media Advice",
  description:
    "Practical guides from Virtual Valley on website costs, building a business website, choosing an agency and planning social media in India.",
  alternates: {
    canonical: "https://thevirtualvalley.com/blog",
  },
};

export default function BlogPage() {
  return (
    <main id="top" className="bg-background text-foreground">
      <Navbar />
      <section className="min-h-screen px-4 pb-24 pt-36 md:px-6">
        <div className="section-shell">
          <div className="max-w-2xl">
            <p className="text-base text-muted">Journal</p>
            <h1 className="mt-4 font-display text-4xl font-normal tracking-tight md:text-5xl">
              Blog
            </h1>
            <p className="section-copy mt-5">
              Practical guidance on website development, digital presence, and social media strategy for Indian brands.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {blogPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
