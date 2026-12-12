import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { BLOG_POSTS, findBlogPost } from "@/data/blog-posts";
import { routeTree } from "@/routeTree.gen";

describe("Blog articles", () => {
  it("has three full articles, each with a photo and sections", () => {
    expect(BLOG_POSTS).toHaveLength(3);
    for (const post of BLOG_POSTS) {
      expect(post.image).toBeTruthy();
      expect(post.sections.length).toBeGreaterThanOrEqual(3);
    }
  });

  it.each(BLOG_POSTS.map((post) => post.slug))("opens its own article page for %s", (slug) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes(`/blog/${slug}`).at(-1)?.routeId).toBe("/blog/$slug");
    expect(findBlogPost(slug)?.slug).toBe(slug);
  });
});
