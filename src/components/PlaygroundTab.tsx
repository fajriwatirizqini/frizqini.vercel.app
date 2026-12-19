import { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

const categories = [
  { slug: "logistic-tech", title: "Logistic Tech", date: "09 Nov 2026" },
  { slug: "fashion-tech", title: "Fashion Tech", date: "07 Nov 2026" },
  { slug: "grocery-mart", title: "E-Commerce: Grocery Mart", date: "07 Nov 2026" },
  { slug: "platform-courses", title: "Platform Courses (EdTech)", date: "30 Oct 2026" },
  { slug: "property-ecommerce", title: "E-Commerce (Property Technology)", date: "26 Oct 2026" },
  { slug: "messages-dashboard", title: "Messages Dashboard (SaaS)", date: "23 Oct 2026" },
];

// Files are named <slug>-<n>.webp
const files = import.meta.glob<string>("../assets/playground/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});

const previewsOf = (slug: string) =>
  Object.keys(files)
    .filter((path) => path.includes(`/${slug}-`))
    .sort()
    .map((path) => files[path]);

export default function PlaygroundTab() {
  const [selected, setSelected] = useState<{ src: string; alt: string } | null>(null);

  return (
    <div className="space-y-12">
      {categories.map(({ slug, title, date }) => (
        <section key={slug} aria-labelledby={`playground-${slug}`} className="space-y-4">
          <div>
            <h3 id={`playground-${slug}`} className="text-lg font-display font-semibold text-foreground">
              {title}
            </h3>
            <p className="text-xs text-muted-foreground">{date}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {previewsOf(slug).map((src, i) => {
              const alt = `${title} preview ${i + 1}`;
              return (
                <button
                  key={src}
                  type="button"
                  aria-label={`Enlarge ${alt}`}
                  onClick={() => setSelected({ src, alt })}
                  className="overflow-hidden rounded-lg border border-border transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <img src={src} alt={alt} loading="lazy" className="block w-full aspect-[4/3] object-cover" />
                </button>
              );
            })}
          </div>
        </section>
      ))}

      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-[95vw] lg:max-w-6xl p-2 pt-12" aria-describedby={undefined}>
          <DialogTitle className="sr-only">{selected?.alt}</DialogTitle>
          {selected && (
            <img src={selected.src} alt={selected.alt} className="block w-full max-h-[80vh] object-contain rounded-md" />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
