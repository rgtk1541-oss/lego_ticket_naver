import Image from "next/image";
import { site } from "@/lib/site";

const Footer = () => {
  return (
    <footer className="bg-[#F4F7FB] sm:py-8 py-6 text-[#3A4454] sm:py-16">
      <div className="container flex flex-col items-center  text-center [font-family:var(--font-noto-sans-kr),sans-serif]">
        <Image
          src="/logo.png"
          alt="레고티켓"
          width={2172}
          height={724}
          className="mb-2 h-16 w-auto sm:h-20"
        />
        <p className="text-[clamp(0.95rem,1.6vw,1.15rem)] font-medium">대표자 : {process.env.NEXT_PUBLIC_CEO}</p>
        <p className="text-[clamp(0.95rem,1.6vw,1.15rem)] font-medium">
          대표전화 :{" "}
          <a href={site.telHref} className="underline-offset-2 hover:underline">
            {site.tel}
          </a>
        </p>
        <p className="mt-4 text-[clamp(0.85rem,1.4vw,1rem)] text-[#7B8796]">
          © 2026 레고티켓. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
