import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { PRODUCT_CATEGORIES, resolveCanonicalProductSlug } from "@/data/products";
import { routeTree } from "@/routeTree.gen";

describe("AKG Marine multi-page routing", () => {
  it("matches all core navigation and detail routes instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const expectedRoutes = [
      "/",
      "/about",
      "/products",
      "/gallery",
      "/blog",
      "/blog/how-to-increase-lifespan-of-marine-auxiliary-engine",
      "/contact",
      ...PRODUCT_CATEGORIES.map((category) => `/products/${category.slug}`),
      "/product/governors",
    ];

    for (const path of expectedRoutes) {
      const matches = router.matchRoutes(path);
      expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
    }
  });

  it("resolves canonical and legacy product slugs accurately", () => {
    expect(resolveCanonicalProductSlug("governors")).toBe("marine-governors");
    expect(resolveCanonicalProductSlug("turbo-charger")).toBe("turbochargers");
    expect(resolveCanonicalProductSlug("hydraulic-motor-pump")).toBe("hydraulic-motors-pumps");
    expect(resolveCanonicalProductSlug("main-auxiliary-engines")).toBe("main-auxiliary-engines");
    expect(resolveCanonicalProductSlug("unknown-equipment")).toBeNull();
  });
});
