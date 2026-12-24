import Image from "next/image";
import { cn } from "cn";

interface BrandLogoProps {
  variant?: "full" | "icon";
  className?: string;
}

export function BrandLogo({ variant = "full", className }: BrandLogoProps) {
  if (variant === "icon") {
    return (
      <div
        className={cn(
          "relative size-8 shrink-0 overflow-hidden rounded-lg border border-slate-200/80 bg-white shadow-xs",
          className,
        )}
      >
        <Image
          src="/Logo.png"
          alt="CompleteLedger"
          width={200}
          height={200}
          className="h-full w-full scale-[2.1] object-cover object-[50%_38%]"
          priority
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative h-10 w-44 shrink-0 overflow-hidden bg-transparent",
        className,
      )}
    >
      <Image
        src="/Logo.png"
        alt="CompleteLedger"
        width={200}
        height={200}
        className="h-full w-full scale-[1.2] object-cover object-[50%_54%]"
        priority
      />
    </div>
  );
}
