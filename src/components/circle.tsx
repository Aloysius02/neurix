import {
  useIsMobile
} from "@/lib/use-mobile"
import gsap from "gsap"
import {
  useGSAP
} from "@gsap/react"
import {
  cn
} from "@/lib/utils"

export default function Circles({
  className
}: {
  className?:string
}) {
  const isMobile = useIsMobile()
  // const angle = 360/4

  useGSAP(()=> {
    const circles = document.querySelectorAll(".circle")
    if (!circles) return

    circles.forEach((item, i)=> {
      gsap.to(item, {
        rotate: 360,
        duration: 30 - (5 * i),
        repeat: -1,
        ease: "linear"
      })
    })
  },
    [])

  function Circle({
    width = isMobile ? 80: 50,
    add = 0,
    length = 2,
    //index = 0
  }) {
    return(
      <div
        style={ {
          width: `calc(${width + add}%)`,
          transform: `translate(-50%,-50%)`
        }}
        className="circle absolute top-[50%] left-[50%] border-[1px] rounded-full borderColor aspect-square">

        {Array.from({
          length
        }).map((_, i)=> {
          const angle = 360/length
          return (
            <div
              key={i}
              style={ {
                transform: `translateX(-50%) rotate(${angle * i}deg)`
              }}
              className="absolute top-0 left-[50%] w-[15px] md:w-[25px] h-[50%] origin-bottom">
              <div
                style={ {
                  //boxShadow: "0 0 50px rgba(61,178,241,0.9)"
                }}
                className="w-full aspect-square absolute top-0 -translate-y-1/2 rounded-full gradient"></div>
            </div>
          )
        })}

      </div>
    )
  }

  const w = isMobile ? 40: 15
  return (
    <div className={cn("absolute w-full h-full", className)}>
      <Circle />
      <Circle add={w} length={3} />
      <Circle add={w * 2} length={3} />
      <Circle add={w * 3} length={3} />
    </div>
  )
}