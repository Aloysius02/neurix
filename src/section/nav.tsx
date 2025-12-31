import {
  Divide as Hamburger
} from 'hamburger-react'
import {
  navLinks
} from "@/constant"
import {
  useIsMobile
} from "@/lib/use-mobile"
import Circles from "@/components/navCircle"
import {
  useState
} from "react"
import Logo from "@/components/logo"
import {
  cn
} from "@/lib/utils"
import BtnOutline from "@/components/btnOutline"
import Gradient from "@/components/gradient"

export default function NavBar() {
  const isMobile = useIsMobile()

  const [isOpen,
    setOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 w-screen border-b-[1px] borderColor z-50">
      <div
        className={cn(" w-full py-4 backdrop-blur-2xl backdrop-blur padding-x max-width flex justify-between  items-center relative z-10", isOpen ? "border-sp": "")}>
        <div className="flex items-center gap-3">
          <div className="w-[35px] sm:w-[40px] aspect-square relative">
            <Logo />
          </div>
          <span className="text-white font-bold text-2xl sm:text-3xl ">Neurix</span>
        </div>

        {/*desktop*/}
        <div className="hidden lg:flex items-center  gap-14 ">
          {navLinks.map((link, i)=>(
            <a key={i} href={`#${link.link}`} className="uppercase text-sm text-muted cursor-pointer hover:text-white duratiom-300">{link.label}</a>
          ))}
          <BtnOutline width={170} height={50} className="relative z-10 ">
            <p className="text-white uppercase font-medium">
              Sign In
            </p>
          </BtnOutline>
        </div>

        {/*mobile*/}
        <BtnOutline width={isMobile ? 60: 80} height={isMobile ? 45: 50} className="relative z-10 lg:hidden">
          <Hamburger size={isMobile ? 28: 35} rounded toggled={isOpen} color="white" toggle={setOpen} />
        </BtnOutline>
      </div>


      {/*nav menu*/}
      <div
        style={ {
          transform: isOpen ? "translateY(0)": "translateY(-100%)"
        }}
        className="absolute top-0 h-[100dvh] left-0 w-screen bg-background transition-all duration-300 ease-in-out flex flex-col justify-center items-center gap-[3rem] sm:gap-[4rem] overflow-hidden pt-[3rem]">

        <Circles />
        <Gradient className="w-[100%] z-10 md:opacity-[0.3]" />
        {navLinks.map((item, i)=>(
          <a href={`#${item.link}`} onClick={()=> setOpen(false)} key={i} className="text-muted text-2xl uppercase cursor-pointer hover:text-white duratiom-300 relative z-10 transition-all">{item.label}</a>
        ))}
        <BtnOutline width={200} height={50} className="relative z-10 ">
          <p className="text-white uppercase font-medium">
            Sign In
          </p>
        </BtnOutline>
      </div>
    </nav>
  )
}