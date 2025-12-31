import {
  CometCard
} from "@/components/ui/comet-card";
import {
  BadgeCheck
} from 'lucide-react';
import {
  pricing
} from "@/constant"
import Button from "@/components/button"
import Highlight from "@/components/highlight"
import {
  navLinks
} from "@/constant"

export default function Pricing() {
  return (
    <section id={navLinks[3].link} className="w-screen relative">
      <div className="max-width padding-x padding-y">
        <div className="w-full text-center flex flex-col justify-center items-center gap-4">
          <p className="text-muted">
            Get started with Brainwave
          </p>
          <h2>Pay once, use  <Highlight>forever</Highlight></h2>
        </div>

        <div className="mt-[4rem] w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {pricing.map((item, i)=>(
            <CometCard translateDepth={5} rotateDepth={15} key={i}>
              <div className="cursor-pointer borderColor border-[1px] rounded-2xl min-h-[250px] bg-background/[0.9] p-8 flex flex-col gap-4">
                <h4 className="text-decorate">{item.title}</h4>
                <p className="text-muted">
                  {item.description}
                </p>
                <div className="flex items-center gap-2">
                  <span className="font-medium text-[3rem]">$</span>
                  <span className="text-[5rem] font-bold">{item.price}</span>
                </div>
                <Button className="w-full md:w-full">
                  <span className="uppercase font-bold">
                    Get Started
                  </span>
                </Button>
                <ul className="flex flex-col gap-8 mt-[2rem]">
                  {item.features.map((feature, i)=>(
                    <li key={i} className="flex items-center gap-4">
                      <BadgeCheck size={30} className="text-purple-400 shrink-0" />
                      <span className="">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </CometCard>
          ))}
        </div>
      </div>
    </section>
  );
}