import Image from "next/image";
import { Maximize2 } from "lucide-react";

import { AnimatedSection } from "@/components/shared/animated-section";
import type { LocaleContent } from "@/i18n/types";
import type { Project } from "@/types/project";

export function ProjectGallery({ content, index, project }: { content: LocaleContent; index: string; project: Project }) {
  const headingId = "project-gallery-heading";
  const copy = content.ui.project.gallery;

  return (
    <section aria-labelledby={headingId} className="border-t border-border py-12 sm:py-14" id="galeria">
      <AnimatedSection>
        <div className="grid gap-7 lg:grid-cols-[10rem_minmax(0,1fr)] lg:gap-12">
          <div>
            <p className="font-mono text-[0.6875rem] text-primary-light">{index}</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-[-0.035em] text-foreground" id={headingId}>
              {copy.title}
            </h2>
          </div>
          <div>
            <p className="max-w-2xl text-base leading-7 text-foreground-secondary">{copy.description}</p>
            <ol className="mt-8 grid gap-6 md:grid-cols-2">
              {project.gallery.map((item, itemIndex) => (
                <li className="min-w-0" key={item.id}>
                  <figure>
                    <a
                      aria-label={`${item.title} · ${copy.openImage}`}
                      className="relative block aspect-[21/10] overflow-hidden rounded-[1.125rem] border border-border bg-card focus-visible:outline-offset-2"
                      style={item.dimensions && { aspectRatio: item.dimensions.width + " / " + item.dimensions.height, maxWidth: item.dimensions.width }}
                      href={item.src}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <Image
                        alt={item.alt}
                        className="object-contain"
                        fill
                        sizes="(min-width: 768px) 38vw, 100vw"
                        src={item.src}
                      />
                      <Maximize2 aria-hidden="true" className="absolute top-2 right-2 rounded-md bg-background/90 p-1.5 text-foreground" size={28} />
                    </a>
                    <figcaption className="mt-4">
                      <p className="font-mono text-[0.625rem] text-primary-light">{String(itemIndex + 1).padStart(2, "0")}</p>
                      <h3 className="mt-1 text-base font-semibold text-foreground">{item.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-foreground-secondary">{item.description}</p>
                      <p className="mt-3 text-sm leading-6 text-foreground-muted">
                        <span className="font-medium text-foreground-secondary">{copy.objective}</span>{" "}{item.objective}
                      </p>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
}
