import {
  DottedGlowBackground
} from "@/components/ui/dotted-glow-background";
import Button from "@/components/button"
import {
  navLinks
} from "@/constant"

export default function CTA() {
  return (
    <section id={navLinks[4].link} className="w-screen bg-background">
      <div className="padding-x padding-y w-full max-w-6xl mx-auto ">
        <div className="w-full gradient rounded-2xl p-[1px] relative">



          <div className="overflow-hidden rounded-2xl relative mx-auto flex w-full items-center justify-center bg-background">

            <div className="absolute inset-0 opacity-[0.07]">
              <img src="/images/hero-ai.jpg" className="w-full h-full object-cover" />
          </div>

          <DottedGlowBackground
            className="pointer-events-none mask-radial-to-50% mask-radial-at-center opacity-20 dark:opacity-100 z-20"
            opacity={1}
            gap={10}
            radius={1.6}
            colorLightVar="--color-neutral-500"
            glowColorLightVar="--color-neutral-600"
            colorDarkVar="--color-neutral-500"
            glowColorDarkVar="--color-sky-800"
            backgroundOpacity={0}
            speedMin={0.3}
            speedMax={1.6}
            speedScale={1}
            />

          <div className="relative z-30 flex w-full flex-col items-center justify-between space-y-6 px-4 sm:px-6 md:px-8 py-20 text-center gap-6 max-w-[600px] mx-auto">
            <h2>Start Smarter Conversations with Neurix</h2>
            <p className="text-muted">
              Neurix brings powerful AI into every conversation—helping you think faster, solve problems, and stay productive without friction.
            </p>
            <Button className="w-[200px]">
              <span className="uppercase font-bold  text-sm md:text-xl">Try Neurix Now</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  </section>
);
}

// Start Smarter Conversations with Neurix
// Subtext / Description
// Neurix brings powerful AI into every conversation—helping you think faster, solve problems, and stay productive without friction.
// Primary CTA Button
// Get Started Free
// Secondary CTA (Optional)
// Try Neurix Now