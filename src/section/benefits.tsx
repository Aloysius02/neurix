import {
  GlowingEffect
} from "@/components/ui/glowing-effect";
import {
  benefits
} from "@/constant"
import Gradient from "@/components/gradient"
export default function Features() {
  return (
    <section className="w-screen">
      <div className="padding-x max-width padding-y mt-10">
        <h2 className="text-center mx-auto w-full max-w-5xl">Experience smarter <br /> conversations with Neurix</h2>
      <ul className="mt-[3rem] w-full grid grid-cols-1 md:grid-cols-2 gap-4 relative">
        <Gradient className="md:w-[50%] md:opacity-[0.5]" />
        {benefits.map((item, i)=>(
          <GridItem
            key={i}
            icon={<item.icon />}
            title={item.title}
            description={item.text}
            color={item.color}
            />
        ))}
      </ul>
    </div>
  </section>
);
}

interface GridItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string
}

const GridItem = ({
  icon, title, description, color
}: GridItemProps) => {
  return (
    <li className="min-h-[14rem] list-none bg-background border-sp relative rounded-2xl ">

      <GlowingEffect
        blur={0}
        borderWidth={2}
        spread={80}
        glow={true}
        disabled={false}
        proximity={64}
        inactiveZone={0.01}
        />
      <div className="relative w-full h-full p-4 md:p-6 flex flex-col gap-4">
        <h4>{title}</h4>
        <p className="text-muted">
          {description}
        </p>
        <div className="w-full flex justify-between items-center gap-4 mt-[3rem]">
          <div
            style={ {
              backgroundColor: color
            }}
            className="rounded-xl w-[50px] aspect-square flex justify-center items-center text-black">
            {icon}
          </div>
          <button className="flex items-center gap-2 cursor-pointer border-b-1 border-transparent hover:border-white p-2 duration-300">
            <p className="">
              Explore
            </p>
            <span className="">{">"}</span>
          </button>
        </div>
      </div>
    </li>
  );
};