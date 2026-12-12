import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { BLOG_POSTS } from "@/data/blog-posts";

export function BlogCards() {
  return (
    <div className="blog-cards">
      {BLOG_POSTS.map((post) => (
        <article key={post.slug} className="blog-card">
          <Link
            to="/blog/$slug"
            params={{ slug: post.slug }}
            className="blog-card__image"
            aria-label={post.title}
          >
            <img
              src={post.image}
              alt={post.imageAlt}
              width={1200}
              height={800}
              loading="lazy"
              decoding="async"
            />
          </Link>
          <div className="blog-card__body">
            <p className="blog-card__meta">{post.readMinutes} min read</p>
            <h3>
              <Link to="/blog/$slug" params={{ slug: post.slug }}>
                {post.title}
              </Link>
            </h3>
            <p>{post.body}</p>
            <Link
              to="/blog/$slug"
              params={{ slug: post.slug }}
              className="text-link blog-card__more"
            >
              Read article <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
