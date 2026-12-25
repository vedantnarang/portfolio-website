import { HomeFooter } from "@/components/home/home-footer";
import { HomeHeader } from "@/components/home/navigation/home-header";
import { PageSwitch } from "@/components/home/navigation/page-switch";
import { action } from "@/components/home/shared/action";

export default function HomeLayout({ children }: LayoutProps<"/">): React.JSX.Element {
  return (
    <div data-portfolio data-surface="paper" className="min-h-dvh bg-paper text-chalk data-switching:bg-carbon data-switching:[&>main]:bg-paper">
      <a
        href="#home"
        className={action({ className: "fixed top-0 left-gutter z-60 -translate-y-full focus:top-safe-top focus:translate-y-2" })}
      >
        Skip to content
      </a>
      <HomeHeader />
      {children}
      <HomeFooter />
      <PageSwitch />
    </div>
  );
}
