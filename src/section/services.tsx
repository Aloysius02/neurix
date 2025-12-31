import {
  GlowingEffect
} from "@/components/ui/glowing-effect";

import {
  Loader
} from 'lucide-react';
import {
  cn
} from "@/lib/utils"
import Highlight from "@/components/highlight"
import {
  BadgeCheck
} from 'lucide-react';
import {
  FaPlay
} from "react-icons/fa";
import {
  neurixServices,
  servicesIcons
} from "@/constant"
import Gradient from "@/components/gradient"
import {
  navLinks
} from "@/constant"

export default function Services() {
  return (
    <section id={navLinks[2].link} className="w-screen">
      <div className="max-width padding-x padding-y">

        {/*heading*/}
        <div className="w-full text-center flex flex-col gap-4 justify-center items-center">
          <h2 className="max-w-3xl">Powerful generative AI designed to empower <Highlight>creators</Highlight></h2>
          <p className="text-muted max-w-2xl text-center">
            Neurix unlocks the full potential of AI-powered applications, enabling smarter, faster, and more intuitive experiences.
          </p>
        </div>

        {/*body*/}
        <div className="mt-[4rem] grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <Card1 />
          <Card2 />
          <Card3 />
        </div>
      </div>
    </section>
  )
}


  // Next-level AI
  // Neurix empowers applications with cutting-edge AI capabilities


  //photo editing
  //Enhance your photos automatically with our AI-powered editing tools. Try it no!!
  //Hey Neurix, enhance this photo


  //Video generation
  //The most advanced AI engine for generating stunning photo and video art. What will you create next?

  function Card1() {
    return(
      <Wrapper className="md:col-span-2">
        <div className="w-full h-full relative overflow-hidden">

          <div className="w-full md:w-[50%] h-full absolute top-0 left-0">
            <img src="/images/service1.png" className="w-full h-full object-cover relative z-10"></img>

            <Gradient className="md:opacity-[0.4] max-md:left-0 opacity-[0.5]" />
          </div>

          <div className="absolute top-[50%] -translate-y-1/2  right-0 p-[2rem] flex flex-col gap-6 w-full max-w-[350px] md:max-w-[400px] lg:max-w-[500px] z-10 lg:right-[4rem]">

            <div className="absolute inset-0 bg-background rounded-full blur-[30px] opacity-[0.6]"></div>

            <div className="flex flex-col gap-3 lg:gap-6 relative">
              <h2>Next-Level AI</h2>
              <p className="text-muted">
                Neurix empowers applications with cutting-edge AI capabilities.
              </p>
            </div>

            <ul className="relative flex flex-col gap-6 lg:gap-8">
              {neurixServices.map((item, i)=>(
                <li key={i} className="flex items-center gap-3">
                  <BadgeCheck size={30} className="text-purple-300 shrink-0 " />
                  <p className="lg:text-2xl">
                    {item}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/*is generating*/}
          <div className="z-20 absolute left-[50%] -translate-x-1/2 bottom-[2rem] rounded-full md:w-[80%] w-[90%] bg-black/[0.8] p-4 flex gap-4 items-center pl-[2rem]">
            <Loader className="text-purple-500" />
            <p className="">
              Ai is generating
            </p>
          </div>
        </div>
      </Wrapper>
    )
  }


  function Card2() {
    return(
      <Wrapper>
        <div className="w-full h-full relative">

          <div className="absolute top-[3rem] left-[3rem] h-[80px] w-[200px] z-20 ">
            <img src="/images/chat.png" className="w-full h-full shadow-2xl brightness-[1.5]"></img>
            <p className="absolute inset-x-4 inset-y-3 text-sm">
              Hey Neurix, enhance this photo
            </p>
          </div>


          <div className="w-full h-full absolute top-0 right-0">
            <Gradient className="md:opacity-[0.4] opacity-[0.5] left-[70%] " />
            <img src="/images/service3.png" className="w-full h-full object-cover relative z-10"></img>
          </div>



          <div className="w-full p-[3rem]  absolute left-0 bottom-0 flex flex-col gap-4 z-10">

            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/[0.5] to-background/[0.7]"></div>

            <h3 className="relative capitalize">photo editing</h3>
            <p className="relative text-muted max-w-[300px] md:max-w-[450px]">
              Enhance your photos automatically with our AI-powered editing tools. Try it no!!
            </p>
          </div>
        </div>
      </Wrapper>
    )
  }


  function Card3() {
    return(
      <Wrapper className="bg-zinc-900 ">
        <div className="w-full h-full p-6 lg:p-10 flex flex-col">

          <div className="w-full h-[50%]  lg:h-[45%] flex pb-[2rem] flex-col justify-between">
            <h3>Video generation</h3>
            <p className="text-muted">
              The most advanced AI engine for generating stunning photo and video art. What will you create next?
            </p>
            <div className="flex items-center justify-between">
              {servicesIcons.map((item, i)=>(
                i === 2 ?
                (<div key={i} className="w-[3.5rem] sm:w-[4rem] aspect-square gradient rounded-2xl flex justify-center items-center">
                  <div className="w-[3.2rem] sm:w-[3.6rem] aspect-square bg-background flex justify-center items-center rounded-2xl text-white">
                    {<item.icon className="shrink-0" size={30} />}
                  </div>
                </div>
                ):
                (<div key={i} className="w-[3.2rem] sm:w-[3.5rem] aspect-square shadow-lg rounded-2xl flex justify-center items-center text-white bg-zinc-800 ">
                  {<item.icon className="shrink-0" size={30} />}
                </div>
                )
              ))}
            </div>
          </div>

          <div className="w-full h-[50%] lg:h-[55%] bg-background relative rounded-2xl overflow-hidden">

            {/*chat bubble*/}
            <div className="absolute top-[3rem] left-[1rem] h-[70px] w-[170px] z-20">
              <img src="/images/chatt.png" className="w-full h-full shadow-2xl "></img>
              <p className="absolute inset-x-4 inset-y-3 text-sm">
                video generated
              </p>
              <span className="absolute right-2 bottom-5 text-xs opacity-[0.7]">just now</span>
            </div>

            {/*play*/}
            <div className="absolute w-full bottom-0 flex items-center p-4 z-20 gap-2">
              <FaPlay />
              <div className="flex-1 h-[2px] bg-white/[0.8] relative">
                <span className="h-full w-[50%] bg-purple-400 absolute left-0"></span>
              </div>
            </div>

            <Gradient className="opacity-[0.4] md:opacity-[0.4] w-[70%] absolute" />
            <img src="/images/service2.png" className="w-full h-full object-cover absolute z-10"></img>
          </div>
        </div>
      </Wrapper>
    )
  }


  function Wrapper({
    children,
    className
  }: {
    children?:React.ReactNode,
    className?:string
  }) {
    return(
      <div className={cn("h-[30rem] md:h-[35rem] lg:h-[40rem] bg-background borderColor border-[1px] relative rounded-2xl", className)}>
        <GlowingEffect
          blur={0}
          borderWidth={2}
          spread={80}
          glow={true}
          disabled={false}
          proximity={64}
          inactiveZone={0.01}
          />
        <div className="w-full h-full rounded-2xl overflow-hidden">

          {children}
        </div>
      </div>
    )
  }