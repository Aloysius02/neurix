import {
  PointerHighlight
} from "@/components/ui/pointer-highlight";

export default function Highlight({
  children,
}: {
  children?:React.ReactNode
}) {
  return (
    <PointerHighlight
      rectangleClassName="border-0 bg-red-400/[0.4]"
      containerClassName="inline-block mx-1"
      pointerClassName="text-red-400"
      >
      <span className="relative z-10">{children}</span>
    </PointerHighlight>
  )
}