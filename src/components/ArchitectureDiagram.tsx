import { ArrowRight } from 'lucide-react';
import type { ArchitectureNode } from '@/data/portfolio';

interface ArchitectureDiagramProps {
  caption: string;
  nodes: ArchitectureNode[];
}

export function ArchitectureDiagram({ caption, nodes }: ArchitectureDiagramProps) {
  return (
    <figure className="rounded-xl border border-line bg-surface p-5 sm:p-6">
      <div className="flex flex-col gap-2.5 md:flex-row md:items-stretch md:gap-2">
        {nodes.map((node, index) => (
          <div
            key={node.label}
            className="flex flex-1 flex-col gap-2.5 md:flex-row md:items-center md:gap-2"
          >
            <div className="flex flex-1 flex-col justify-center rounded-lg border border-line-strong bg-surface-elevated px-3.5 py-3 text-left">
              <p className="text-xs font-semibold leading-snug text-ink sm:text-sm">{node.label}</p>
              <p className="mt-1 text-[11px] leading-snug text-ink-tertiary">{node.sublabel}</p>
            </div>
            {index < nodes.length - 1 && (
              <ArrowRight
                aria-hidden="true"
                className="mx-auto h-4 w-4 shrink-0 rotate-90 text-accent md:mx-0 md:rotate-0"
              />
            )}
          </div>
        ))}
      </div>
      <figcaption className="mt-4 text-xs text-ink-tertiary">{caption}</figcaption>
    </figure>
  );
}
