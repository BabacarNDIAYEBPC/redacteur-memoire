import { useRoute, Link } from "wouter";
import Layout from "@/components/Layout";
import Breadcrumbs from "@/components/Breadcrumbs";
import NotFound from "@/pages/not-found";
import FaqAccordion from "@/components/FaqAccordion";
import { CtaBand } from "@/components/CallCTA";
import { useSeo, breadcrumbsLd, faqLd } from "@/hooks/useSeo";
import { SITE_URL, BRAND, PHONE_DISPLAY } from "@/lib/constants";
import { POST_BY_SLUG, POSTS } from "@/content/posts";
import { Clock, Calendar, ArrowLeft } from "lucide-react";

export default function BlogPostPage() {
  const [, params] = useRoute("/blog/:slug");
  const slug = params?.slug ?? "";
  const post = POST_BY_SLUG[slug];
  if (!post) return <NotFound />;

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    image: `${SITE_URL}${post.cover}`,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Person", name: "Excellence Catalane — Perpignan" },
    publisher: {
      "@type": "Organization",
      name: BRAND,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/favicon.svg` },
    },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
    articleSection: post.category,
  };

  useSeo({
    title: `${post.title} | ${BRAND}`,
    description: post.description,
    path: `/blog/${post.slug}`,
    type: "article",
    image: `${SITE_URL}${post.cover}`,
    publishedTime: post.date,
    jsonLd: [
      articleLd,
      breadcrumbsLd([
        { name: "Accueil", path: "/" },
        { name: "Blog", path: "/blog" },
        { name: post.title, path: `/blog/${post.slug}` },
      ]),
      faqLd(post.faq),
    ],
  });

  const related = POSTS.filter((p) => p.slug !== post.slug && p.category === post.category).slice(0, 3);
  const fallback = related.length < 3 ? POSTS.filter((p) => p.slug !== post.slug && !related.includes(p)).slice(0, 3 - related.length) : [];
  const relatedFinal = [...related, ...fallback].slice(0, 3);

  return (
    <Layout>
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <Breadcrumbs
          items={[
            { name: "Accueil", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]}
        />
      </section>

      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16">
        <header className="mb-8">
          <div className="flex items-center gap-3 mb-4 text-sm">
            <span className="px-2.5 py-0.5 bg-secondary/20 text-slate-800 rounded-full text-xs font-semibold">
              {post.category}
            </span>
            <span className="text-muted-foreground inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {new Date(post.date).toLocaleDateString("fr-FR", { year: "numeric", month: "long", day: "numeric" })}
            </span>
            <span className="text-muted-foreground inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> {post.readingMinutes} min de lecture
            </span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground leading-tight mb-6">
            {post.title}
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {post.intro}
          </p>
        </header>

        <div className="aspect-[16/9] rounded-xl overflow-hidden mb-10 bg-muted">
          <img
            src={`${import.meta.env.BASE_URL}${post.cover.replace(/^\//, "")}`}
            alt={post.title}
            width={1200}
            height={675}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="prose prose-slate max-w-none">{post.body}</div>

        <section className="mt-16 pt-10 border-t border-border">
          <h2 className="font-serif text-2xl font-semibold text-foreground mb-6">
            Questions fréquentes
          </h2>
          <FaqAccordion items={post.faq} />
        </section>
      </article>

      {relatedFinal.length > 0 && (
        <section className="bg-muted/40 py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-semibold text-foreground mb-6">
              Articles liés
            </h2>
            <div className="grid sm:grid-cols-3 gap-6">
              {relatedFinal.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="bg-card border border-border rounded-xl p-5 hover:border-primary hover:shadow-sm transition-all flex flex-col"
                >
                  <span className="text-xs text-primary font-semibold uppercase tracking-wider mb-2">{p.category}</span>
                  <h3 className="font-serif text-lg font-semibold text-foreground leading-snug mb-2 line-clamp-3">
                    {p.title}
                  </h3>
                  <span className="text-sm text-muted-foreground line-clamp-2 mt-auto">{p.description}</span>
                </Link>
              ))}
            </div>
            <div className="mt-8">
              <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">
                <ArrowLeft className="w-4 h-4" /> Tous les articles du blog
              </Link>
            </div>
          </div>
        </section>
      )}

      <CtaBand
        title="Une question, un projet d'accompagnement ?"
        subtitle={`Le plus simple reste un appel direct au ${PHONE_DISPLAY}. Première rencontre offerte.`}
      />
    </Layout>
  );
}
