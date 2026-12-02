import logo from "@/assets/ibns-logo.png.asset.json";

type LogoProps = { className?: string };

/** The supplied IBN.S logo — never mirrored, recoloured or stretched. */
export function Logo({ className = "h-7 md:h-8 lg:h-10" }: LogoProps) {
  return (
    <span dir="ltr" className="inline-flex shrink-0">
      <img src={logo.url} alt="IBN.S" draggable={false} width={447} height={132} className={`w-auto select-none object-contain ${className}`} />
    </span>
  );
}
