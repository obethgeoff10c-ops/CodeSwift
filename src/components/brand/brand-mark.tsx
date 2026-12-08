import { cn } from "@/lib/utils";

interface BrandMarkProps {
  className?: string;
  showWordmark?: boolean;
  showDescriptor?: boolean;
  size?: "sm" | "md" | "lg";
}

const sizeMap = {
  sm: "h-7 w-7",
  md: "h-8 w-8",
  lg: "h-10 w-10",
};

export function BrandMark({
  className,
  showWordmark = true,
  showDescriptor = false,
  size = "md",
}: BrandMarkProps) {
  return (
    <div className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <span
        className={cn(
          "relative inline-flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF7A2F] to-[#FF5500] shadow-[0_8px_20px_-6px_rgba(255,106,26,0.55)]",
          sizeMap[size]
        )}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className="h-[66%] w-[66%]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M23.5 8.5C21.6 6.4 18.8 5.5 15.6 5.5C10.5 5.5 7 8.1 7 11.7C7 14.9 9.5 16.6 13.7 17.5L17.2 18.2C19.2 18.6 20.1 19.3 20.1 20.5C20.1 22.1 18.3 23.1 15.7 23.1C13.1 23.1 10.9 22.2 9.2 20.5L6.5 23.2C8.7 25.4 11.9 26.5 15.6 26.5C21.1 26.5 24.8 23.8 24.8 20C24.8 16.6 22.4 14.9 17.8 14L14.5 13.3C12.6 12.9 11.7 12.3 11.7 11.2C11.7 9.8 13.3 8.9 15.7 8.9C17.9 8.9 19.7 9.6 21 11L23.5 8.5Z"
            fill="#FFFFFF"
          />
        </svg>
      </span>
      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[1.125rem] font-bold tracking-[-0.03em] text-[#111318]">
            Code<span className="text-[#111318]">Swift</span>
          </span>
          {showDescriptor && (
            <span className="mt-0.5 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-slate-500">
              Technology &amp; Intelligence
            </span>
          )}
        </span>
      )}
    </div>
  );
}
