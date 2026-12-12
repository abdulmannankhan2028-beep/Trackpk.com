import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { StorePage } from "@/components/storefront/StorePage";
import { BLOG_POSTS, findBlogPost } from "@/data/blog-posts";
import { STORE_CONFIG } from "@/data/store-config";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = findBlogPost(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    const post = loaderData?.post;
    const title = post
      ? `${post.title} — ${STORE_CONFIG.brandName} Blog`
      : `Article not found — ${STORE_CONFIG.brandName}`;
    const description = post?.body ?? `This ${STORE_CONFIG.brandName} article could not be found.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: BlogArticlePage,
});

function BlogArticlePage() {
  const { post } = Route.useLoaderData();
  const others = BLOG_POSTS.filter((item) => item.slug !== post.slug);
  const date = new Date(post.date).toLocaleDateString("en-PK", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <StorePage>
      <article className="section-wrap page-section blog-article">
        <Link to="/blog" className="text-link blog-article__back">
          <ArrowLeft aria-hidden="true" /> All posts
        </Link>
        <p className="eyebrow">
          <span className="eyebrow__line" />
          {date} · {post.readMinutes} min read
        </p>
        <h1>{post.title}</h1>
        <p className="blog-article__lead">{post.body}</p>
        <img
          className="blog-article__image"
          src={post.image}
          alt={post.imageAlt}
          width={1200}
          height={800}
          decoding="async"
        />
        <div className="blog-article__content">
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
              {section.tips ? (
                <ul>
                  {section.tips.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>
        <div className="blog-article__more">
          <h2>Keep reading</h2>
          <div className="blog-article__links">
            {others.map((item) => (
              <Link
                key={item.slug}
                to="/blog/$slug"
                params={{ slug: item.slug }}
                className="blog-article__link"
              >
                <img
                  src={item.image}
                  alt=""
                  width={1200}
                  height={800}
                  loading="lazy"
                  decoding="async"
                />
                <span>{item.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </article>
    </StorePage>
  );
}
