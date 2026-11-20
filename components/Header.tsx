import Image from "next/image";

export default function Header() {
  return (
    <header className="relative z-10 flex justify-center px-6 pt-6 sm:pt-8">
      <div className="rounded-2xl border border-brand/20 bg-[#faf7ee] px-4 py-1 shadow-[0_0_40px_-20px_#e6bf7040]">
      <Image src="/logo.png" alt="Digital Nisal" width={2172} height={724} priority sizes="240px" className="h-auto w-[210px] sm:w-[240px]" />
      </div>
    </header>
  );
}
