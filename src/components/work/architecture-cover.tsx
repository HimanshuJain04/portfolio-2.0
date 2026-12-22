import type { ArchFlow } from "@/constants/work";
import { Fragment } from "react";
import { FiArrowRight } from "react-icons/fi";

export function ArchitectureCover({ flows }: { flows: ArchFlow[] }) {
  const spine = flows[0]?.nodes ?? [];
  const satellites = flows.slice(1).map((flow) => flow.label);

  return (
    <div className="relative flex aspect-[16/9] w-full flex-col items-center justify-center gap-4 overflow-hidden rounded-lg border border-black/10 bg-black/[0.015] p-5 dark:border-white/10 dark:bg-white/[0.02]">
      <span className="absolute left-3 top-2.5 font-mono text-[10px] uppercase tracking-widest text-neutral-400 dark:text-neutral-600">
        ~/architecture
      </span>

      <div className="flex flex-wrap items-center justify-center gap-2">
        {spine.map((node, i) => (
          <Fragment key={node}>
            <span className="rounded-md border border-black/10 bg-black/[0.04] px-3 py-1.5 font-mono text-[11px] text-neutral-700 dark:border-white/15 dark:bg-white/[0.06] dark:text-neutral-200">
              {node}
            </span>
            {i < spine.length - 1 && (
              <FiArrowRight className="size-3.5 shrink-0 text-neutral-400" />
            )}
          </Fragment>
        ))}
      </div>

      {satellites.length > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {satellites.map((label) => (
            <span
              key={label}
              className="rounded border border-black/[0.08] px-2 py-0.5 font-mono text-[10px] text-neutral-500 dark:border-white/[0.08]"
            >
              {label}
            </span>
          ))}
        </div>
      )}

      <span className="font-mono text-[10px] text-neutral-400 dark:text-neutral-600">
        confidential · diagram only
      </span>
    </div>
  );
}
