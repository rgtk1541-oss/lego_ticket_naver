import Image from "next/image";
import Fade from "@/components/Fade";
import { site } from "@/lib/site";

const brandLetters = [
  { char: "레", color: "#E3000B" },
  { char: "고", color: "#F0B000" },
  { char: "티", color: "#006CB4" },
  { char: "켓", color: "#009640" },
] as const;

const Hero = () => {
  return (
    <section className="relative h-auto overflow-hidden lg:h-[110vh]">
      <div
        aria-hidden
        className="absolute inset-0 bg-cover bg-center lg:bg-fixed"
        style={{ backgroundImage: "url(/bg.png)" }}
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.35)_0%,rgba(255,255,255,0.72)_46%,rgba(255,255,255,0.4)_100%)] lg:bg-[linear-gradient(100deg,rgba(255,255,255,0.12)_0%,rgba(255,255,255,0.55)_40%,rgba(255,255,255,0.88)_100%)]"
      />

      <div className="container relative grid h-auto items-start gap-2 pt-[clamp(5.25rem,22vw,9rem)] lg:h-full lg:grid-cols-2 lg:items-end lg:gap-8 lg:pt-[clamp(4.5rem,13vw,9rem)]">
        <Fade
          variant="fade-right"
          className="relative order-2 h-72 w-full sm:h-80 lg:order-1 lg:h-full"
        >
          <Image
            src="/lego.png"
            alt="레고티켓 캐릭터"
            fill
            preload
            sizes="(max-width: 1024px) 90vw, 48vw"
            className="object-contain object-bottom drop-shadow-[0_24px_40px_rgba(0,0,0,0.28)] lg:origin-bottom lg:scale-110"
          />
        </Fade>

        <Fade variant="fade-left" className="order-1 self-center lg:order-2">
          <p className="inline-flex rounded-full bg-[#1565FF] px-4 py-2 text-sm font-bold text-white shadow-[0_8px_20px_rgba(21,101,255,0.45)] sm:px-5 sm:py-2.5 sm:text-lg lg:text-xl">
           지금 바로! 365일 즉시연결!
          </p>

          <p className="mt-3 text-[clamp(1.2rem,5.4vw,3.15rem)] leading-tight font-bold tracking-[-0.04em] text-[#121212] sm:mt-4 sm:whitespace-nowrap [font-family:var(--font-gmarket-sans),sans-serif] [text-shadow:0_2px_12px_rgba(255,255,255,0.85)]">
            업계 최고한도! 최저 수수료!
          </p>

          <h1 className="mt-1 text-[clamp(2.7rem,13vw,7.5rem)] leading-none font-bold tracking-[-0.05em] [font-family:var(--font-gmarket-sans),sans-serif] [text-shadow:0_6px_0_rgba(0,0,0,0.08)]">
            {brandLetters.map((letter) => (
              <span key={letter.char} style={{ color: letter.color }}>
                {letter.char}
              </span>
            ))}
          </h1>

          <div className="mt-5 flex flex-col gap-2.5 sm:mt-8 sm:gap-3">
            <a
              href={site.telHref}
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#0084FF] px-4 py-3 text-white shadow-[0_12px_28px_rgba(0,132,255,0.45)] transition-transform hover:scale-[1.02] sm:gap-3 sm:px-6 sm:py-4"
            >
              <img src="/icons/call.svg" alt="" className="size-7 shrink-0 sm:size-9" />
              <span className="text-[clamp(0.9rem,3.6vw,1.45rem)] leading-none font-bold tracking-tight whitespace-nowrap [font-family:var(--font-noto-sans-kr),sans-serif]">
                <span className="font-medium">전화상담</span> {site.tel}
              </span>
            </a>

            <a
              href={site.channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#572DFF] px-4 py-3 text-white shadow-[0_12px_28px_rgba(87,45,255,0.45)] transition-transform hover:scale-[1.02] sm:gap-3 sm:px-6 sm:py-4"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white sm:size-11">
                <img
                  src="/icons/channel.png"
                  alt=""
                  className="size-6 object-contain sm:size-8"
                />
              </span>
              <span className="text-[clamp(0.9rem,3.6vw,1.45rem)] leading-none font-bold tracking-tight whitespace-nowrap [font-family:var(--font-noto-sans-kr),sans-serif]">
                <span className="font-medium">채널톡상담</span> 클릭시 바로연결
              </span>
            </a>
          </div>
        </Fade>
      </div>
    </section>
  );
};

export default Hero;
