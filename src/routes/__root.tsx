import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { MotionConfig } from "framer-motion";
import { useEffect, type ReactElement, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { Footer } from "../components/Footer";
import { Navbar } from "../components/Navbar";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent(): ReactElement {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-white px-6 py-24">
      <div className="max-w-lg text-center">
        <p className="text-xs font-semibold tracking-[0.22em] text-ocean uppercase">
          404 — Route Not Found
        </p>
        <h1 className="mt-4 font-display text-5xl font-bold text-navy sm:text-6xl">
          Page not found
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          The requested equipment page or section could not be located. Browse our complete marine
          machinery catalog or return to the AKG Marine homepage.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-lg bg-ocean px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy"
          >
            Return Home
          </Link>
          <Link
            to="/products"
            className="inline-flex items-center justify-center rounded-lg border border-navy/25 bg-white px-6 py-3 text-sm font-semibold text-navy transition-colors hover:bg-ice"
          >
            View All Products
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps): ReactElement {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-white px-6 py-24">
      <div className="max-w-md text-center">
        <p className="text-xs font-semibold tracking-[0.22em] text-marine-blue uppercase">
          Unexpected Error
        </p>
        <h1 className="mt-3 font-display text-2xl font-bold tracking-tight text-navy">
          This page did not load
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          Something went wrong while loading this view. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-lg bg-ocean px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-ice"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        title: "AKG Marine | Reconditioned Ship Machinery & Marine Spare Parts Supplier",
      },
      {
        name: "description",
        content:
          "AKG Marine is a trusted supplier and exporter of reconditioned ship machinery, main and auxiliary engines, oil purifiers, turbochargers, governors, and marine spare parts from Alang, India since 2006.",
      },
      { name: "author", content: "AKG Marine" },
      {
        property: "og:title",
        content: "AKG Marine | Reliable Marine Parts. Global Supply.",
      },
      {
        property: "og:description",
        content:
          "Quality reconditioned ship machinery, marine equipment, and spare parts sourced from Alang, India.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "alternate icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { readonly children: ReactNode }): ReactElement {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen bg-white text-navy antialiased">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent(): ReactElement {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <MotionConfig reducedMotion="user">
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">
            <Outlet />
          </main>
          <Footer />
        </div>
      </MotionConfig>
    </QueryClientProvider>
  );
}
