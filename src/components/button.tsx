import {
  cn
} from "@/lib/utils"

type props = {
  className?:string,
  children?:React.ReactNode,
  gradient?:boolean
}

export default function Button({
  className,
  children,
  gradient,
}: props) {
  return (
    <button
      style={ {
        boxShadow: gradient ? "": "0 0 20px inset rgba(0,0,0,0.5)"
      }}
      className={cn("cursor-pointer relative md:w-[250px] md:h-[60px] w-[150px] h-[50px] rounded-tr-3xl rounded-bl-3xl duration-300 hover:rounded-tr-[0px] hover:rounded-tl-3xl hover:rounded-bl-[0px] hover:rounded-br-3xl bg-white", className, gradient ? "text-white gradient": "text-black ")}>

      <div className=" absolute flex justify-center items-center font-medium inset-0">
        {children}
      </div>
    </button>
  )
}