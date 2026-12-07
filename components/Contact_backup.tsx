import Image from "next/image";
import { site } from "@/lib/site";

const Contact = () => {
  return (
    <section className="bg-white py-20 text-center sm:py-28">
      <div className="container flex flex-col items-center">
        <p className="text-[clamp(1.8rem,4vw,3rem)] font-bold tracking-[-0.04em] text-[#121212] [font-family:var(--font-gmarket-sans),sans-serif]">
          업계 최고한도! 최저 수수료!
        </p>
        <Image
          src="/logo.png"
          alt="레고티켓"
          width={2172}
          height={724}
          className="mt-6 h-[clamp(5.5rem,14vw,10rem)] w-auto"
        />
        <h2 className="mt-4 text-[clamp(2.2rem,5vw,3.8rem)] font-bold tracking-[-0.04em] text-[#1565FF] [font-family:var(--font-gmarket-sans),sans-serif]">
           문의주세요.
        </h2>
        <p className="mt-8 text-[clamp(1.05rem,2vw,1.4rem)] leading-relaxed font-medium text-[#1A1A1A] [font-family:var(--font-noto-sans-kr),sans-serif]">
          레고티켓은 언제 어디서나 친절한 상담을 약속드립니다.
          <br />
          365일 24시간 연중무휴 레고티켓의 친절한 상담원을 만나보세요!
          <br />
          간편하게 문의주시면 신속한 입금을 도와드립니다.
        </p>

        <div className="mt-10 flex w-full flex-col items-center gap-3">
          <a
            href={site.telHref}
            className="inline-flex items-center justify-center gap-3 rounded-full bg-[#0084FF] px-6 py-3.5 text-white shadow-[0_12px_28px_rgba(0,132,255,0.35)] transition-transform hover:scale-[1.02] sm:px-8 sm:py-4"
          >
            <img src="/icons/call.svg" alt="" className="size-8 shrink-0 sm:size-9" />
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
              <img src="/icons/channel.png" alt="" className="size-7 object-contain sm:size-8" />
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
