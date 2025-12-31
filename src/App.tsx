import {
  NavBar,
  Hero,
  Benefits,
  Collaboration,
  Services,
  Pricing,
  CTA,
  Footer
} from "@/section"
import ScrollProgress from "@/components/scrollProgress"

export default function Home() {
  return (
    <main className="relative w-screen">
      <NavBar />
      <Hero />
      <Benefits />
      <Collaboration />
      <Services />
      <Pricing />
      <CTA />
      <Footer />
      <ScrollProgress />
      <div className="h-full absolute hidden right-10 top-0 w-[1px] border-r-[1px] borderColor"></div>
      <div className="hidden h-full absolute left-10 top-0 w-[1px] border-r-[1px] borderColor"></div>
    </main>
  )
}



  //pnpm dlx shadcn@latest init