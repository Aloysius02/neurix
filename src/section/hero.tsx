import {
  Loader
} from 'lucide-react';
import Button from "@/components/button"

import Circles from "@/components/circle"

export default function Hero() {
  return (
    <section id="hero" className="w-[100vw] min-h-[100dvh]  bg-background text-foreground relative overflow-hidden">

      <div className="max-width padding-x mx-auto pt-[13rem]">
        <div className="w-full h-full relative flex flex-col gap-10 items-center">
          <Circles className="md:top-[3rem] max-md:top-[-3rem]" />
          {/*heading*/}
          <div className="w-full flex justify-center items-center text-center flex-col gap-8 z-10 relative">
            <h1 className="md:max-w-3xl lg:max-w-5xl text-center h1 capitalize">Unlock new possibilities through intelligent chats with <span className="text-decorate relative z-10">
              Neurix
            </span>
            </h1>
            <p className="sm:max-w-2xl lg:max-w-3xl text-muted px-4 desc">
              Unleash the power of AI with Neurix and elevate your productivity through Neurix, the open AI chat app.
            </p>

            <Button>
              <p className="uppercase font-bold text-sm md:text-xl">
                Get Started
              </p>
            </Button>
          </div>


          {/*image*/}
          <div className=" w-full relative">
            <div className="w-full max-w-5xl left-[50%] -translate-x-1/2 top-0 -translate-y-[150px] absolute opacity-[0.1]">
              <img src="/images/aii.png" className="w-full object-cover h-full " loading="lazy" />
          </div>
          <div className="w-full max-w-5xl mx-auto aspect-square absolute left-[50%]  -translate-x-1/2 rounded-full top-0 -translate-y-[200px] bg-gradient-to-b from-purple-400 to-slate-800 blur-[150px] opacity-[0.8] sm:opacity-[0.5]"></div>


          <div
            className="mt-[2rem] relative w-full max-w-5xl rounded-2xl  relative overflow-hidden gradient mx-auto p-[2px] md:p-[3px]">

            <div className="w-full h-[30px] bg-slate-800 rounded-t-2xl"></div>

            {/**/}
            <div className="w-full h-[400px] md:h-[450px] lg:h-[550px] relative bg-background overflow-hidden rounded-b-2xl">
              <div className="absolute inset-0 bg-gradient-to-b from-purple-400 to-slate-800 blur-[250px] hidden"></div>
              <img src="/images/hero-ai.jpg" className="w-full h-full md:h-[130%] relative object-cover" loading="lazy" />

            <div className="absolute left-[50%] -translate-x-1/2 bottom-[2rem] rounded-full md:w-[80%] w-[90%] bg-black/[0.7] p-4 flex gap-4 items-center pl-[2rem]">
              <Loader color="purple" />
              <p className="">
                Ai is generating
              </p>
            </div>
          </div>

          {/**/}
          <div className="w-[90%] h-[30px] rounded-b-2xl bg-slate-600 mx-auto"></div>
          <div className="w-[80%] h-[30px] rounded-b-2xl bg-slate-700 mx-auto"></div>
          <div className="w-[70%] h-[30px] rounded-b-2xl bg-slate-800 mx-auto"></div>
        </div>
      </div>
    </div>
  </div>
</section>
)
}