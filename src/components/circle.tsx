import {
  memo,
  useRef
} from "react"
import gsap from "gsap"
import {
  useGSAP
} from "@gsap/react"

import {
  useIsMobile
} from "@/lib/use-mobile"
import {
  cn
} from "@/lib/utils"

type CirclesProps = {
  className?: string
}

type CircleProps = {
  width?: number
  add?: number
  length?: number
}

const Circle = memo(function Circle({
  width,
  add = 0,
  length = 2,
}: CircleProps) {
  const angle = 360 / length

  return (
    <div
      className="circle will-change-transform absolute top-1/2 left-1/2 aspect-square rounded-full border borderColor"
      style={ {
        width: `calc(${width! + add}%)`,
        transform: "translate(-50%, -50%)",
      }}
      >
      {Array.from({
        length
      }).map((_, i) => (
        <div
          key={i}
          className="absolute top-0 left-1/2 h-1/2 w-[15px] origin-bottom md:w-[25px]"
          style={ {
            transform: `translateX(-50%) rotate(${angle * i}deg)`,
          }}
          >
          <div className="gradient absolute top-0 aspect-square w-full -translate-y-1/2 rounded-full" />
        </div>
      ))}
    </div>
  )
})

function Circles({
  className
}: CirclesProps) {
  const containerRef = useRef < HTMLDivElement > (null)
  const isMobile = useIsMobile()

  const baseWidth = isMobile ? 80: 50
  const spacing = isMobile ? 40: 15

  useGSAP(
    () => {
      if (
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return
      }

      const circles = gsap.utils.toArray < HTMLDivElement > (".circle")
      if (!circles.length) return

      const tl = gsap.timeline({
        repeat: -1
      })

      circles.forEach((circle, index) => {
        tl.to(
          circle,
          {
            rotate: 360,
            duration: 30 - index * 5,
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
          threshold: 0.1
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
    <div
      ref={containerRef}
      className={cn("absolute h-full w-full", className)}
      >
      <Circle width={baseWidth} />
      <Circle width={baseWidth} add={spacing} length={3} />
      <Circle width={baseWidth} add={spacing * 2} length={3} />
      <Circle width={baseWidth} add={spacing * 3} length={3} />
    </div>
  )
}

export default memo(Circles)
  // import {
  //   useIsMobile
  // } from "@/lib/use-mobile"
  // import gsap from "gsap"
  // import {
  //   useGSAP
  // } from "@gsap/react"
  // import {
  //   cn
  // } from "@/lib/utils"
  // import {
  //   memo
  // } from "react"

  // function Circles({
  //   className
  // }: {
  //   className?:string
  // }) {
  //   const isMobile = useIsMobile()
  //   // const angle = 360/4

  //   useGSAP(()=> {
  //     const circles = document.querySelectorAll(".circle")
  //     if (!circles) return

  //     circles.forEach((item, i)=> {
  //       gsap.to(item, {
  //         rotate: 360,
  //         duration: 30 - (5 * i),
  //         repeat: -1,
  //         ease: "linear"
  //       })
  //     })
  //   },
  //     [])

  //   function Circle({
  //     width = isMobile ? 80: 50,
  //     add = 0,
  //     length = 2,
  //     //index = 0
  //   }) {
  //     return(
  //       <div
  //         style={ {
  //           width: `calc(${width + add}%)`,
  //           transform: `translate(-50%,-50%)`
  //         }}
  //         className="circle will-change-transform absolute top-[50%] left-[50%] border-[1px] rounded-full borderColor aspect-square">

  //         {Array.from({
  //           length
  //         }).map((_, i)=> {
  //           const angle = 360/length
  //           return (
  //             <div
  //               key={i}
  //               style={ {
  //                 transform: `translateX(-50%) rotate(${angle * i}deg)`
  //               }}
  //               className="absolute top-0 left-[50%] w-[15px] md:w-[25px] h-[50%] origin-bottom">
  //               <div
  //                 className="w-full aspect-square absolute top-0 -translate-y-1/2 rounded-full gradient"></div>
  //             </div>
  //           )
  //         })}

  //       </div>
  //     )
  //   }

  //   const w = isMobile ? 40: 15
  //   return (
  //     <div className={cn("absolute w-full h-full", className)}>
  //       <Circle />
  //       <Circle add={w} length={3} />
  //       <Circle add={w * 2} length={3} />
  //       <Circle add={w * 3} length={3} />
  //     </div>
  //   )
  // }


  // export default memo(Circles)