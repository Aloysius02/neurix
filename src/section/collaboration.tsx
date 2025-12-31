import {
  useRef
} from "react"
import gsap from "gsap"
import {
  useGSAP
} from "@gsap/react"
import {
  BadgeCheck
} from "lucide-react"

import {
  collabContent,
  collabApps,
  navLinks
} from "@/constant"
import Highlight from "@/components/highlight"
import BtnOutline from "@/components/btnOutline"
import Logo from "@/components/logo"
import {
  useIsMobile
} from "@/lib/use-mobile"

/* -------------------------------------------------------------------------- */
/*                                   TYPES                                    */
/* -------------------------------------------------------------------------- */

type CollabApp = {
  id: string
  title: string
  icon: string
  width: number
  height: number
}

type CircleProps = {
  width: number
  add?: number
  array: CollabApp[]
}

/* -------------------------------------------------------------------------- */
/*                              MAIN COMPONENT                                */
/* -------------------------------------------------------------------------- */

export default function Collaboration() {
  const containerRef = useRef < HTMLDivElement > (null)
  const isMobile = useIsMobile()

  const firstPart = collabApps.slice(0, 3)
  const secondPart = collabApps.slice(3)

  const baseWidth = isMobile ? 70: 100

  useGSAP(
    () => {
      // Respect reduced motion
      if (
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return
      }

      const circles = gsap.utils.toArray < HTMLDivElement > (".collaCircle")
      if (!circles.length) return

      const tl = gsap.timeline({
        repeat: -1
      })

      circles.forEach((circle, index) => {
        tl.to(
          circle,
          {
            rotate: index % 2 === 0 ? -360: 360,
            duration: 30,
            ease: "linear",
          },
          0
        )
      })

      // Pause animation when offscreen
      const observer = new IntersectionObserver(
        ([entry]) => {
          entry.isIntersecting ? tl.play(): tl.pause()
        },
        {
          threshold: 0.15
        }
      )

      containerRef.current && observer.observe(containerRef.current)

      return () => {
        observer.disconnect()
        tl.kill()
      }
    },
    {
      scope: containerRef
    }
  )

  return (
    <section
      ref={containerRef}
      id={navLinks[1].link}
      className="w-screen overflow-hidden"
      >
      <div className="max-width padding-x padding-y flex flex-col gap-[5rem] lg:flex-row lg:items-start lg:justify-between lg:gap-[12rem]">
        {/* ------------------------------------------------------------------ */}
        {/* LEFT                                                               */}
        {/* ------------------------------------------------------------------ */}
        <div className="flex flex-col gap-8 lg:flex-1 lg:gap-14">
          <h2 className="max-w-2xl">
            An Intelligent Chat App Designed to Make{" "}
            <Highlight>Collaboration</Highlight> Seamless
          </h2>

          <div className="flex flex-col gap-6 lg:gap-12">
            {collabContent.map((item, index) => (
              <div key={index} className="flex items-start gap-4">
                <BadgeCheck
                  size={30}
                  className="shrink-0 text-purple-300"
                  />
                <div className="flex flex-col gap-3">
                  <h4>{item.title}</h4>
                  {item.text && (
                    <p className="max-w-[400px] text-muted">
                      {item.text}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <BtnOutline
            width={isMobile ? 150: 200}
            height={isMobile ? 50: 60}
            className="mt-4"
            >
            Try It Now
          </BtnOutline>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* RIGHT                                                              */}
        {/* ------------------------------------------------------------------ */}
        <div className="flex flex-col gap-[6rem] lg:flex-1 lg:gap-[3rem]">
          <p className="text-muted">
            Driven by intelligent automation and reinforced with
            enterprise-grade security, it provides a reliable and efficient
            solution for teams that want to streamline workflows, collaborate
            better, and work smarter every day.
          </p>

          <div
            style={ {
              width: `${isMobile ? baseWidth * 4: baseWidth * 5}px`,
            }}
            className="relative mx-auto flex aspect-square items-center justify-center"
            >
            {/* Center Logo */}
            <div
              style={ { width: `${baseWidth}px` }}
              className="absolute aspect-square rounded-full gradient"
              >
              <div className="absolute inset-1 rounded-full bg-background p-3">
                <Logo />
              </div>
            </div>

            <Circle width={baseWidth} add={3} array={firstPart} />
            <Circle width={baseWidth} add={5} array={secondPart} />
          </div>
        </div>
      </div>
    </section>
  )
}

  /* -------------------------------------------------------------------------- */
  /*                                   CIRCLE                                   */
  /* -------------------------------------------------------------------------- */

  function Circle({
    width,
    add = 0,
    array
  }: CircleProps) {
    const length = array.length
    const angle = 360 / length

    return (
      <div
        className="collaCircle absolute left-1/2 top-1/2 aspect-square rounded-full border borderColor will-change-transform"
        style={ {
          width: `calc(${width * add}px)`,
          transform: "translate(-50%, -50%)",
        }}
        >
        {array.map((item, index) => (
          <div
            key={item.id}
            className="absolute left-1/2 top-0 h-1/2 origin-bottom"
            style={ {
              transform: `translateX(-50%) rotate(${angle * index}deg)`,
            }}
            >
            <div className="absolute top-0 flex aspect-square w-[3rem] -translate-y-1/2 items-center justify-center rounded-2xl border borderColor bg-background md:w-[3.2rem] lg:w-[4rem]">
              <img
              src={item.icon}
              width={item.width}
              height={item.height}
              alt={item.title}
              loading="lazy"
              />
          </div>
        </div>
        ))}
    </div>
  )
}