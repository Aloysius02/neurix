import {
  cn
} from "@/lib/utils"

export default function Logo({
  className
}: {
  className?:string
}) {
  return (
    <img src="/images/logo.png" alt="logo" className={cn("w-full h-full object-cover", className)}></img>
  )
}