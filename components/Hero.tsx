import Image from "next/image";
import Fade from "@/components/Fade";
import { site } from "@/lib/site";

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
            alt="레고티켓"
            fill
            preload
            sizes="(max-width: 1024px) 90vw, 48vw"
            className="object-contain object-bottom drop-shadow-[0_24px_40px_rgba(0,0,0,0.28)] lg:origin-bottom lg:scale-110"
          />
        </Fade>

        <Fade variant="fade-left" className="order-1 self-center lg:order-2">
          <h1>
            <Image
              src="/hero-title.png"
              alt="레고티켓"
              width={1984}
              height={793}
              preload
              sizes="(max-width: 1024px) 90vw, 48vw"
              className="h-auto w-full max-w-[640px]"
            />
          </h1>

          <div className="mt-5 flex flex-col gap-2.5 sm:mt-8 sm:gap-3">
            <a
              href={site.telHref}
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#0084FF] px-4 py-3 text-white shadow-[0_12px_28px_rgba(0,132,255,0.45)] transition-transform hover:scale-[1.02] sm:gap-3 sm:px-6 sm:py-4"
            >
              <img src="/icons/call.svg" alt="레고티켓" className="size-7 shrink-0 sm:size-9" />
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
                  alt="레고티켓"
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
