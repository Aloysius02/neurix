import {
  NavBar,
  Hero,
  Benefits
} from "@/section"

export default function Home() {
  return (
    <main className="relative w-screen">
      <NavBar />
      <Hero />
      <Benefits />
      <div className="h-full absolute hidden lg:block right-10 top-0 w-[1px] border-r-[1px] borderColor"></div>
      <div className="hidden h-full absolute lg:block left-10 top-0 w-[1px] border-r-[1px] borderColor"></div>
    </main>
  )
}



  //pnpm dlx shadcn@latest init