import type { ArchFlow } from "@/constants/work";
import { Fragment } from "react";
import { FiArrowRight } from "react-icons/fi";

export function ArchitectureCover({ flows }: { flows: ArchFlow[] }) {
  return (
    <div className="relative flex aspect-[16/9] w-full flex-col justify-center gap-2 overflow-hidden rounded-lg border border-black/10 bg-black/[0.015] px-5 pb-8 pt-9 dark:border-white/10 dark:bg-white/[0.02]">
      <span className="absolute left-3 top-2.5 font-mono text-[10px] uppercase tracking-widest text-neutral-400 dark:text-neutral-600">
        ~/architecture
      </span>

      {flows.map((flow) => (
        <div key={flow.label} className="flex items-start gap-2.5">
          <span className="w-[72px] shrink-0 pt-1 text-right font-mono text-[9px] uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
            {flow.label}
          </span>
          <div className="flex flex-1 flex-wrap items-center gap-1">
            {flow.nodes.map((node, i) => (
              <Fragment key={node}>
                <span className="rounded border border-black/10 bg-black/[0.04] px-1.5 py-0.5 font-mono text-[9px] leading-tight text-neutral-700 dark:border-white/15 dark:bg-white/[0.06] dark:text-neutral-200">
                  {node}
                </span>
                {i < flow.nodes.length - 1 && (
                  <FiArrowRight className="size-2.5 shrink-0 text-neutral-400 dark:text-neutral-600" />
                )}
              </Fragment>
            ))}
          </div>
        </div>
      ))}

      <span className="absolute inset-x-0 bottom-2.5 text-center font-mono text-[10px] text-neutral-400 dark:text-neutral-600">
        confidential · diagram only
      </span>
    </div>
  );
}
