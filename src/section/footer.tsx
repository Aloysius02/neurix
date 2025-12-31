import {
  socials
} from "@/constant"

export default function Footer() {
  return (
    <footer className="w-screen">
      <div className="max-width padding-x padding-y flex flex-col justify-center gap-8 md:justify-between  items-center ">
        <p className="text-muted">
          © {new Date().getFullYear()}. All rights reserved.
        </p>
        <div className="flex items-center gap-10">
          {socials.map((item, i)=>(
            <a key={i}>
              <item.icon className="text-muted cursor-pointer hover:text-white duration-300" size={30} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}