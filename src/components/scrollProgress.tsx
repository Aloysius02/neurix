import {
  useGSAP
} from "@gsap/react"
import ScrollTrigger from "gsap/ScrollTrigger";
import gsap from "gsap"
import {
  ChevronRight
} from 'lucide-react';

gsap.registerPlugin(useGSAP, ScrollTrigger)

export default function ScrollProgress() {

  useGSAP(()=> {
    const progressCircle: any = document.querySelector(".progress-circle");
    if (!progressCircle) return

    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const progress = Math.round(self.progress * 100);

        progressCircle.style.background = `
        conic-gradient(
        #f4b5b5 ${progress}%,
        transparent ${progress}%
        )
        `;
      }
    });
  },
    [])

  return (
    <div
      style={ {
        background: "conic-gradient( #f4b5b5 0% , transparent 0%)"
      }}
      className="w-[60px] md:w-[100px] aspect-square fixed md:right-4 md:bottom-4 right-2 bottom-2 rounded-full z-50 progress-circle cursor-pointer">
      <a href="#hero" className="absolute inset-1  md:inset-2 bg-background rounded-full flex justify-center items-center">
        <ChevronRight size={30} className="rotate-[-90deg] shrink-0" />
      </a>
    </div>
  )
}