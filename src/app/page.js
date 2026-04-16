import { Banner } from "@/components/ui/overrides/banner";
import { Hero } from "@/components/ui/overrides/hero";
import { NavHeader } from "@/components/ui/overrides/nav-header";

export default function Home() {
  return (
    <main className="h-screen flex flex-col overflow-hidden">
      <NavHeader />

      {/* Banner */}
      <section className="h-[30vh] min-h-[180px] max-h-[260px]">
        <Banner />
      </section>

      {/* Hero */}
      <section className="flex-1 flex items-center justify-center px-4">
        <Hero />
      </section>
    </main>
  );
}