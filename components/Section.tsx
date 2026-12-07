import Fade from "@/components/Fade";
import { site } from "@/lib/site";

const brandLetters = [
  { char: "레", color: "#E3000B" },
  { char: "고", color: "#F0B000" },
  { char: "티", color: "#006CB4" },
  { char: "켓", color: "#009640" },
] as const;

const processes = [
  {
    title: "이용 방법",
    img: "/section3-1.png",
    width: 2656,
    height: 1382,
    alt: "레고티켓",
  },
  {
    title: "취급 상품권",
    img: "/section3-2.png",
    width: 2656,
    height: 1320,
    alt: "레고티켓",
  },
] as const;

const Section = () => {
  return (
      <>
       <section className="bg-white py-20 sm:py-40">
      <div className="container">
        <Fade inView variant="fade">
        <a
          href={site.telHref}
          className="mx-auto mb-8 flex w-fit items-center justify-center rounded-full border border-[#1565FF]/15 bg-[#F4F8FF] px-8 py-4 text-[clamp(1.35rem,2.8vw,2rem)] font-bold tracking-[-0.03em] text-[#1565FF] transition-colors hover:bg-[#1565FF] hover:text-white sm:px-10 sm:py-5 [font-family:var(--font-gmarket-sans),sans-serif]"
        >
          쿠팡상품결제 <span className="text-red-500">업체 모집중</span> · 문의가능
        </a>
        <h2 className="sr-only">비상금 서비스, 복잡하게 기다리지 마세요! 레고티켓에서 도와드립니다.</h2>
        <img
          src="/section2.png"
          alt="레고티켓"
          width={2832}
          height={1500}
          className="mx-auto h-auto w-full max-w-[1416px]"
        />
        </Fade>

        <Fade
          inView
          variant="fade"
          delay={0.2}
          className="mx-auto mt-12 flex w-full flex-row flex-wrap items-center justify-center gap-3 sm:mt-14 sm:gap-5"
        >
          <a
            href={site.telHref}
            className="inline-flex items-center justify-center gap-3 rounded-full border-[6px] border-white bg-[#0084FF] px-5 py-3.5 text-white shadow-[0_14px_28px_rgba(0,102,204,0.38),0_4px_10px_rgba(16,40,80,0.12)] transition-transform hover:scale-[1.02] sm:px-6 sm:py-4"
          >
            <img src="/icons/call.svg" alt="레고티켓" className="size-8 shrink-0 sm:size-9" />
            <span className="text-[clamp(1.05rem,2.2vw,1.6rem)] leading-none font-bold tracking-tight whitespace-nowrap [font-family:var(--font-noto-sans-kr),sans-serif]">
              <span className="font-medium">전화상담</span> {site.tel}
            </span>
          </a>

          <a
            href={site.channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 rounded-full border-[6px] border-white bg-[#572DFF] px-5 py-3.5 text-white shadow-[0_14px_28px_rgba(87,45,255,0.4),0_4px_10px_rgba(16,40,80,0.12)] transition-transform hover:scale-[1.02] sm:px-6 sm:py-4"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white sm:size-11">
              <img
                src="/icons/channel.png"
                alt="레고티켓"
                className="size-7 object-contain sm:size-8"
              />
            </span>
            <span className="text-[clamp(1.05rem,2.2vw,1.6rem)] leading-none font-bold tracking-tight whitespace-nowrap [font-family:var(--font-noto-sans-kr),sans-serif]">
              <span className="font-medium">채널톡상담</span> 클릭시 바로연결
            </span>
          </a>
        </Fade>
      </div>
          </section>

      <section className="bg-[linear-gradient(180deg,#DCE9FF_0%,#F4F8FF_42%,#E4EEFF_100%)] pt-20 sm:pt-32">
        <div className="container flex flex-col gap-20 sm:gap-28">
          {processes.map((process, processIndex) => (
            <Fade key={process.title} inView variant="fade" delay={processIndex * 0.08}>
              <h2 className="sr-only">{process.title}</h2>
              <img
                src={process.img}
                alt="레고티켓"
                width={process.width}
                height={process.height}
                className="mx-auto h-auto w-full max-w-[1328px] rounded-[2rem] bg-white shadow-[0_24px_60px_rgba(21,101,255,0.18)]"
              />
            </Fade>
          ))}
        </div>

        <p className="mt-20 bg-[#1565FF] px-4 py-6 text-center text-[clamp(1.1rem,2.4vw,1.8rem)] font-bold text-white shadow-[0_14px_36px_rgba(21,101,255,0.35)] sm:mt-28 sm:py-8 [font-family:var(--font-noto-sans-kr),sans-serif]">
          {brandLetters.map((letter) => (
            <span
              key={letter.char}
              className="[-webkit-text-stroke:2px_#fff] [paint-order:stroke_fill]"
              style={{ color: letter.color }}
            >
              {letter.char}
            </span>
          ))}
          의 고객센터는{" "}
          <span className="text-[#FFE14A]">365일 24시간 연중무휴</span>
          로 운영됩니다.
        </p>
      </section>
      </>
  );
};

export default Section;
