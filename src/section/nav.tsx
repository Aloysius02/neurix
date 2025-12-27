import Button from "@/components/button"
import {
  Divide as Hamburger
} from 'hamburger-react'
import {
  navLinks
} from "@/constant"
import {
  useIsMobile
} from "@/lib/use-mobile"

import {
  useState
} from "react"

export default function NavBar() {
  const isMobile = useIsMobile()

  const [isOpen,
    setOpen] = useState(false)

  return (
    <div className="fixed top-0 left-0 w-screen border-b-[1px] borderColor z-50 ">
      <div className="w-full py-4 backdrop-blur-2xl backdrop-blur padding-x max-width flex justify-between items-center">
        <span className="text-white font-bold text-2xl sm:text-3xl ">Neurix</span>

        {/*desktop*/}
        <div className="hidden lg:flex items-center  gap-14 ">
          {navLinks.map((link, i)=>(
            <a className="uppercase text-sm text-muted cursor-pointer hover:text-white duratiom-300" key={i}>{link.link}</a>
          ))}
          <Button gradient className=" w-[170px] h-[50px] md:w-[170px] md:h-[50px] ">
            <Button className="w-[166px] h-[46px] md:w-[166px] md:h-[46px] bg-background text-white">
              <p className="text-white uppercase font-medium">
                Sign In
              </p>
            </Button>
          </Button>
        </div>

        {/*mobile*/}
        <Button gradient className="lg:hidden w-[60px] h-[45px] md:w-[80px] md:h-[50px] ">
          <Button className=" w-[56px] h-[41px] md:w-[76px]  md:h-[46px] bg-background text-white">
            <Hamburger size={isMobile ? 28 : 35} rounded toggled={isOpen} color="white" toggle={setOpen} />
          </Button>
        </Button>
      </div>
    </div>
  )
}