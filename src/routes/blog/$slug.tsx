import type { ReactElement } from "react";

import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";

import { InquiryCtaBanner } from "@/components/InquiryCtaBanner";
import { ImageRevealFrame, RevealBlock } from "@/components/MotionPrimitives";
import { getBlogArticleBySlug, getRelatedBlogArticles } from "@/data/blog";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const article = getBlogArticleBySlug(params.slug);
    if (article === null) {
      throw notFound();
    }
    return {
      article,
      relatedArticles: getRelatedBlogArticles(article.slug, 3),
    };
  },
  head: ({ loaderData }) => {
    const title =
      loaderData === undefined
        ? "Article | AKG Marine"
        : `${loaderData.article.title} | AKG Marine`;
    const description =
      loaderData === undefined
        ? "Marine machinery insights from AKG Marine."
        : loaderData.article.excerpt;
    return {
      meta: [
        { title },
        { name: "description", content: description },
      ],
    };
  },
  component: BlogDetailPage,
});

function BlogDetailPage(): ReactElement {
  const { article, relatedArticles } = Route.useLoaderData();

  return (
    <div className="bg-white">
      <section className="bg-gradient-to-r from-[#1D448B] to-[#2593D0] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 rounded-lg bg-white/15 px-3.5 py-1.5 text-xs font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-white hover:text-navy"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Insights &amp; Updates</span>
          </Link>

          <p className="mt-6 text-xs font-semibold tracking-[0.2em] text-white/90 uppercase">
            {article.category}
          </p>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.14]">
            {article.title}
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-6 text-xs text-white/90">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              <span>{article.publishedAt}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              <span>{article.readTime}</span>
            </span>
          </div>
        </div>
      </section>

      <article className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <ImageRevealFrame>
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-ice p-6 sm:p-10">
              <img
                src={article.featuredImage.url}
                alt={article.featuredImage.alt}
                className="mx-auto max-h-[420px] w-auto object-contain"
              />
            </div>
          </ImageRevealFrame>

          <RevealBlock className="mt-10 space-y-10">
            <p className="rounded-r-xl border-l-4 border-ocean bg-ice px-5 py-4 text-lg leading-relaxed font-medium text-navy">
              {article.excerpt}
            </p>

            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-navy">{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-base leading-relaxed text-slate-600">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </RevealBlock>
        </div>
      </article>

      <section className="border-t border-slate-100 bg-ice py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl">
            Related Articles
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedArticles.map((related) => (
              <Link
                key={related.slug}
                to="/blog/$slug"
                params={{ slug: related.slug }}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-all hover:border-ocean/50 hover:shadow-md"
              >
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] text-ocean uppercase">
                    {related.category}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold text-navy group-hover:text-ocean">
                    {related.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{related.excerpt}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ocean uppercase">
                  <span>Read Article</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <InquiryCtaBanner />
    </div>
  );
}
