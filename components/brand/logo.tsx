import { cn } from "@/lib/utils";
import Image from "next/image";

type LogoProps = {
  className?: string;
  compact?: boolean;
};

export function Logo({ className, compact = false }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Image
        src="/images/genome-no-bg.svg"
        alt="GenomeJS logo"
        width={40}
        height={40}
        className="dark:drop-shadow-[0_0_2px_#ff690080]"
      />

      {!compact ? (
        <span className="text-base font-semibold tracking-tight">
          Genome
          <span className="text-primary">JS</span>
        </span>
      ) : null}
    </span>
  );
}
