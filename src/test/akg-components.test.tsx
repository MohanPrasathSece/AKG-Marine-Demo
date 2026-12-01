import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from "@tanstack/react-router";
import { render, screen } from "@testing-library/react";
import { MotionConfig } from "framer-motion";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { beforeAll, describe, expect, it } from "vitest";

import { Footer } from "@/components/Footer";
import { InquiryCtaBanner } from "@/components/InquiryCtaBanner";
import { Navbar } from "@/components/Navbar";
import { AKG_ASSETS } from "@/data/assets";
import { BLOG_ARTICLES, getBlogArticleBySlug } from "@/data/blog";
import { COMPANY_INFO, NAVIGATION_ITEMS, SERVICES_LIST, WHY_CHOOSE_US_ITEMS } from "@/data/company";
import { GALLERY_PHOTOS } from "@/data/gallery";
import { getProductBySlug, PRODUCT_CATEGORIES } from "@/data/products";

class TestIntersectionObserver {
  observe(): void {}
  unobserve(): void {}
  disconnect(): void {}
}

beforeAll(() => {
  Object.defineProperty(window, "IntersectionObserver", {
    writable: true,
    value: TestIntersectionObserver,
  });
});

function renderShellWithComponents(): void {
  const queryClient = new QueryClient();
  const rootRoute = createRootRoute({
    component: () => (
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
    ),
  });
  const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/",
    component: () => <InquiryCtaBanner />,
  });
  const routeTree = rootRoute.addChildren([indexRoute]);
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: ["/"] }),
  });

  render(
    <QueryClientProvider client={queryClient}>
      <MotionConfig reducedMotion="always">
        <RouterProvider router={router} />
      </MotionConfig>
    </QueryClientProvider>,
  );
}

describe("AKG Marine components and verified catalog integrity", () => {
  it("renders Navbar, InquiryCtaBanner, and Footer with complete business details", async () => {
    renderShellWithComponents();

    expect(
      await screen.findByRole("heading", { name: /Looking for Reliable Marine Spare Parts\?/u }),
    ).toBeInTheDocument();

    for (const navItem of NAVIGATION_ITEMS) {
      expect(screen.getAllByRole("link", { name: navItem.label }).length).toBeGreaterThan(0);
    }

    expect(screen.getByRole("link", { name: /Parts on Demand/u })).toBeInTheDocument();
    expect(screen.getByText(COMPANY_INFO.trademarkDisclaimer)).toBeInTheDocument();
    expect(screen.getAllByText(/\+91 987 919 1005/u).length).toBeGreaterThan(0);
    expect(screen.getByRole("link", { name: COMPANY_INFO.email })).toBeInTheDocument();
  });

  it("exposes all 8 verified product categories and lookup helpers", () => {
    expect(PRODUCT_CATEGORIES).toHaveLength(8);
    for (const category of PRODUCT_CATEGORIES) {
      const found = getProductBySlug(category.slug);
      expect(found?.name).toBe(category.name);
      expect(category.galleryImages.length).toBeGreaterThan(0);
    }
    expect(WHY_CHOOSE_US_ITEMS).toHaveLength(6);
    expect(SERVICES_LIST).toHaveLength(6);
  });

  it("includes verified gallery photography, blog articles, and local AKG Marine assets", () => {
    expect(GALLERY_PHOTOS.length).toBeGreaterThanOrEqual(8);
    expect(BLOG_ARTICLES.length).toBeGreaterThanOrEqual(3);

    const firstArticle = BLOG_ARTICLES[0];
    expect(firstArticle).toBeDefined();
    if (firstArticle !== undefined) {
      expect(getBlogArticleBySlug(firstArticle.slug)?.title).toBe(firstArticle.title);
    }

    expect(AKG_ASSETS.logo.url).toBe("/images/akg-marine-logo.png");
    const assetValues: ReadonlyArray<{ readonly url: string; readonly alt: string }> =
      Object.values(AKG_ASSETS);
    expect(assetValues).toHaveLength(21);
    for (const asset of assetValues) {
      expect(asset.url).toMatch(/^\/images\//u);
      expect(asset.alt.length).toBeGreaterThan(0);
      expect(existsSync(join(process.cwd(), "public", asset.url))).toBe(true);
    }
  });
});
