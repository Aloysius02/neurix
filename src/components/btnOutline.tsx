import {
  cn
} from "@/lib/utils"

type props = {
  className?:string,
  children?:React.ReactNode,
  width?:number,
  height?:number,
  innerClassName?:string
}

export default function Button({
  className,
  innerClassName,
  children,
  width,
  height,
}: props) {



  return (
    <button
      style={ {
        ...(width && height && {
          width: `${width}px`,
          height: `${height}px`
        })
      }}
      className={cn("cursor-pointer relative rounded-tr-3xl rounded-bl-3xl duration-300 hover:rounded-tr-[0px] hover:rounded-tl-3xl hover:rounded-bl-[0px] hover:rounded-br-3xl gradient", className)}>
      <div
        style={ {
          ...(width && height && {
            width: `${width - 4}px`,
            height: `${height - 4}px`
          })
        }}
        className={cn("cursor-pointer relative rounded-tr-3xl rounded-bl-3xl duration-300 hover:rounded-tr-[0px] hover:rounded-tl-3xl hover:rounded-bl-[0px] hover:rounded-br-3xl bg-background flex justify-center items-center text-white font-medium uppercase mx-auto", innerClassName)}>
        {children}
      </div>
    </button>
  )
}