import { createFileRoute, notFound, redirect } from "@tanstack/react-router";

import { resolveCanonicalProductSlug } from "@/data/products";

export const Route = createFileRoute("/product/$slug")({
  beforeLoad: ({ params }) => {
    const canonical = resolveCanonicalProductSlug(params.slug);
    if (canonical === null) {
      throw notFound();
    }
    throw redirect({
      to: "/products/$slug",
      params: { slug: canonical },
    });
  },
});
