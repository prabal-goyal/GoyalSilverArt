import { ImageOffIcon } from "lucide-react";

import { cn } from "@/lib/utils";

/** Shown in place of a product photo when none has been supplied yet. */
export function ProductImagePlaceholder({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-1 bg-muted text-muted-foreground",
        className
      )}
    >
      <ImageOffIcon className="size-6" />
      <span className="text-xs">Photo coming soon</span>
    </div>
  );
}
