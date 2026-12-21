import { cn } from "@/lib/utils";

export function PortfolioWidth({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}): React.JSX.Element {
  return <div className={cn("mx-auto w-full max-w-portfolio px-gutter", className)}>{children}</div>;
}
