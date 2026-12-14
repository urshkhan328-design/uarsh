import { cn } from "@/lib/utils";

export function ProductCardSkeleton() {
  return (
    <div className="flex flex-col bg-white border border-black/8 animate-pulse">
      <div className="aspect-[4/5] w-full bg-[#EAE4D7]" />
      <div className="p-5 space-y-3">
        <div className="h-3 w-20 bg-[#EAE4D7]" />
        <div className="h-5 w-3/4 bg-[#EAE4D7]" />
        <div className="h-3.5 w-1/2 bg-[#EAE4D7]" />
        <div className="flex justify-between items-center pt-2">
          <div className="h-4 w-20 bg-[#EAE4D7]" />
          <div className="h-8 w-24 bg-[#EAE4D7]" />
        </div>
      </div>
    </div>
  );
}

export function PageHeaderSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("animate-pulse space-y-3", className)}>
      <div className="h-3 w-28 bg-[#EAE4D7]" />
      <div className="h-10 w-72 bg-[#EAE4D7]" />
      <div className="h-4 w-96 max-w-full bg-[#EAE4D7]" />
    </div>
  );
}
