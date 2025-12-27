import {
  cn
} from "@/lib/utils"

export default function Gradien({
  className
}: {
  className?:string
}) {

  return (
    <div className={cn("w-full mx-auto aspect-square absolute left-[50%]  -translate-x-1/2 rounded-full top-[50%] -translate-y-1/2 bg-gradient-to-b from-purple-400 to-slate-800 blur-[150px] opacity-[0.8] sm:opacity-[0.5]", className)}></div>
  )
}