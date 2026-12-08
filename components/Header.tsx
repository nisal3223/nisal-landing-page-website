import Image from "next/image";

export default function Header() {
  return (
    <header className="brand-header relative z-10 w-full px-5 py-3 sm:px-8 sm:py-4">
      <div className="mx-auto flex max-w-[1160px] items-center justify-center">
        <Image src="/logo.png" alt="Digital Nisal" width={2172} height={724} priority sizes="(min-width: 640px) 270px, 240px" className="h-auto w-[240px] max-w-full sm:w-[270px]" />
      </div>
    </header>
  );
}
