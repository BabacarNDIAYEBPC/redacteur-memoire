import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

export interface FAQItem {
  question: string;
  answer: string;
}

interface FAQSchemaProps {
  items: FAQItem[];
  title?: string;
  subtitle?: string;
  className?: string;
}

export function FAQSchema({ items, title = "Questions fréquentes", subtitle, className = "" }: FAQSchemaProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  useEffect(() => {
    const id = "faq-schema-" + Math.random().toString(36).slice(2, 8);
    const schema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: items.map((it) => ({
        "@type": "Question",
        name: it.question,
        acceptedAnswer: { "@type": "Answer", text: it.answer },
      })),
    };
    const tag = document.createElement("script");
    tag.type = "application/ld+json";
    tag.id = id;
    tag.text = JSON.stringify(schema);
    document.head.appendChild(tag);
    return () => {
      document.getElementById(id)?.remove();
    };
  }, [items]);

  return (
    <section className={`py-16 bg-white ${className}`}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-2">{title}</h2>
          {subtitle && <p className="text-muted-foreground">{subtitle}</p>}
        </div>
        <div className="space-y-3">
          {items.map((it, i) => {
            const open = openIdx === i;
            return (
              <div key={i} className="border border-gray-200 rounded-xl overflow-hidden bg-white hover:border-secondary/50 transition-colors">
                <button
                  type="button"
                  onClick={() => setOpenIdx(open ? null : i)}
                  className="w-full flex items-center justify-between gap-4 text-left px-5 py-4 hover:bg-gray-50 transition-colors"
                  aria-expanded={open}
                >
                  <span className="font-semibold text-primary">{it.question}</span>
                  <ChevronDown className={`w-5 h-5 text-secondary flex-shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
                </button>
                {open && (
                  <div className="px-5 pb-5 pt-0 text-muted-foreground leading-relaxed">{it.answer}</div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
