import {
  collabContent,
  collabApps
} from "@/constant"
import Highlight from "@/components/highlight"

import {
  BadgeCheck
} from 'lucide-react';
import BtnOutline from "@/components/btnOutline"
import {
  useIsMobile
} from "@/lib/use-mobile"
import gsap from "gsap"
import {
  useGSAP
} from "@gsap/react"
import Logo from "@/components/logo"
import {
  navLinks
} from "@/constant"


export default function Collaboration() {
  const firstPart = collabApps.slice(0, 3);
  const secondPart = collabApps.slice(3);
  const isMobile = useIsMobile()

  useGSAP(()=> {
    const circles = document.querySelectorAll(".collaCircle")
    if (!circles) return

    circles.forEach((item, i)=> {
      gsap.to(item, {
        rotate: i % 2 == 0 ? -360: 360,
        duration: 30,
        repeat: -1,
        ease: "linear"
      })
    })
  },
    [])

  const basew = isMobile ? 70: 100
  return (
    <section id={navLinks[1].link} className="w-screen overflow-hidden">
      <div className="max-width padding-x padding-y flex flex-col lg:flex-row lg:items-start lg:justify-between gap-[5rem] lg:gap-[12rem]">

        {/*left*/}
        <div className="lg:flex-1 flex flex-col gap-8 lg:gap-14">
          <h2 className="max-w-2xl">An Intelligent Chat App Designed to Make
            <Highlight>
              Collaboration
            </Highlight>
            Seamless
          </h2>
          <div className="flex flex-col gap-6 lg:gap-12">
            {collabContent.map((item, i)=>(
              <div key={i} className="flex items-start gap-4">
                <BadgeCheck size={30} className="text-purple-300 shrink-0 " />
                <div className="flex flex-col gap-3">
                  <h4>{item.title}</h4>
                  {item.text && <p className="text-muted max-w-[400px]">
                    {item.text}
                  </p>
                  }
                </div>
              </div>
            ))}
          </div>
          <BtnOutline
            width={isMobile ? 150: 200}
            height={isMobile ? 50: 60}
            className="mt-[1rem]">
            Try It Now
          </BtnOutline>
        </div>

        {/*right*/}
        <div className="lg:flex-1 flex flex-col gap-[6rem] sm:gap-[6rem] lg:gap-[3rem]">
          <p className="text-muted">
            Driven by intelligent automation and reinforced with enterprise-grade security, it provides a reliable and efficient solution for teams that want to streamline workflows, collaborate better, and work smarter every day.
          </p>
          <div
            style={ {
              width: `${isMobile ? basew * 4: basew * 5}px`
            }}
            className="relative aspect-square flex justify-center items-center mx-auto">
            <div
              style={ {
                width: `${basew}px`
              }}
              className="aspect-square rounded-full gradient absolute">
              <div className="absolute inset-1 bg-background rounded-full p-3">
                <Logo />
              </div>
            </div>

            <Circle width={basew} add={isMobile ? 3: 3} array={firstPart} />
            <Circle width={basew} add={isMobile ? 5: 5} array={secondPart} />
          </div>
        </div>
      </div>
    </section>
  )
}




  type arrayProp = {
    id: string,
    title: string,
    icon: string,
    width: number,
    height: number
  }

  type props = {
    width: number,
    add?:number,
    array: arrayProp[]
  }

  function Circle({
    width,
    add = 0,
    array
  }: props) {

    const length = array.length
    return(
      <div
        style={ {
          width: `calc(${width * add}px)`,
          transform: `translate(-50%,-50%)`
        }}
        className="absolute top-[50%] left-[50%] border-[1px] rounded-full borderColor aspect-square collaCircle">

        {array.map((item, i)=> {
          const angle = 360/length
          return (
            <div
              key={i}
              style={ {
                transform: `translateX(-50%) rotate(${angle * i}deg)`
              }}
              className="absolute top-0 left-[50%] w-fit h-[50%] origin-bottom">
              <div
                className="w-[3rem] md:w-[3.2rem] lg:w-[4rem] aspect-square absolute top-0  rounded-2xl flex justify-center items-center borderColor border-[1px] bg-background -translate-y-1/2">
                <img
                width={item.width}
                height={item.height}
                src={item.icon}
                />
            </div>
          </div>
        )
        })}

    </div>
  )
}