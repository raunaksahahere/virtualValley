import Link from "next/link";

type BlogCardProps = {
  post: {
    slug: string;
    title: string;
    excerpt: string;
    category: string;
    date: string;
    readTime: string;
  };
};

export default function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="flex h-full flex-col rounded-[1.75rem] border border-border bg-surface p-6">
      <div className="flex items-center justify-between gap-4">
        <span className="rounded-full border border-border px-3 py-1 text-base font-medium text-accent">
          {post.category}
        </span>
        <span className="text-base text-muted">
          {post.readTime}
        </span>
      </div>
      <h3 className="mt-6 font-display text-2xl font-normal tracking-tight text-foreground">
        {post.title}
      </h3>
      <p className="mt-4 text-base leading-7 text-muted">{post.excerpt}</p>
      <div className="mt-6 flex items-center justify-between">
        <span className="text-base text-muted">
          {new Date(post.date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </span>
        <Link href={`/blog/${post.slug}`} className="text-base font-normal tracking-tight text-foreground hover:text-accent">
          Read More
        </Link>
      </div>
    </article>
  );
}
