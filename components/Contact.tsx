import Image from "next/image";
import { site } from "@/lib/site";

const Contact = () => {
  return (
    <section className="bg-white py-20 text-center sm:py-28">
      <div className="container flex flex-col items-center">
        <h2 className="sr-only">업계 최고한도! 최저 수수료! 레고티켓 문의주세요.</h2>
        <Image
          src="/section4.png"
          alt="레고티켓"
          width={1304}
          height={1104}
          sizes="(max-width: 652px) 100vw, 652px"
          className="h-auto w-full max-w-[652px]"
        />

        <div className="mt-10 flex w-full flex-col items-center gap-3">
          <a
            href={site.telHref}
            className="inline-flex items-center justify-center gap-3 rounded-full bg-[#0084FF] px-6 py-3.5 text-white shadow-[0_12px_28px_rgba(0,132,255,0.35)] transition-transform hover:scale-[1.02] sm:px-8 sm:py-4"
          >
            <img src="/icons/call.svg" alt="레고티켓" className="size-8 shrink-0 sm:size-9" />
            <span className="text-[clamp(1rem,2.2vw,1.4rem)] leading-none font-bold tracking-tight whitespace-nowrap [font-family:var(--font-noto-sans-kr),sans-serif]">
              <span className="font-medium">전화상담</span> {site.tel}
            </span>
          </a>
          <a
            href={site.channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 rounded-full bg-[#572DFF] px-6 py-3.5 text-white shadow-[0_12px_28px_rgba(87,45,255,0.35)] transition-transform hover:scale-[1.02] sm:px-8 sm:py-4"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white sm:size-11">
              <img src="/icons/channel.png" alt="레고티켓" className="size-7 object-contain sm:size-8" />
            </span>
            <span className="text-[clamp(1rem,2.2vw,1.4rem)] leading-none font-bold tracking-tight whitespace-nowrap [font-family:var(--font-noto-sans-kr),sans-serif]">
              <span className="font-medium">채널톡상담</span> 클릭시 바로연결
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
