import Fade from "@/components/Fade";
import { site } from "@/lib/site";

const brandLetters = [
  { char: "레", color: "#E3000B" },
  { char: "고", color: "#F0B000" },
  { char: "티", color: "#006CB4" },
  { char: "켓", color: "#009640" },
] as const;

const cards = [
  {
  title: "신용카드 할부",
    image: "/strength_1.png",
    lines: ["카드사별 대금 소요시간", "평균 5분 이내"],
  },
  {
    title: "소액결제",
    image: "/strength_2.png",
    lines: ["소액결제 한도로",'비상금을 만들어보세요.'],
  },
  {
    title: "정보이용료 ",
    image: "/strength_3.png",
    lines: ["정보이용료 한도로",'비상금을 만들어보세요.'],
  },
] as const;

const processes = [
  {
    title: "이용 방법",
    limit: "",
    note: null,
    notices: [],
    isStep: true,
    steps: [
      {
        img: '/process_1.png',
        desc:["1. 24시간 연중무휴", "365일 무료상담"]
      },
      {
        img: '/process_2.png',
        desc:["2. 상담 및 절차 안내 후", "소액결제·매입 진행"]
      },
      {
        img: '/process_3.png',
        desc:["3. 결제 매입 확인 후", "신속 입금 처리"]
      },
    ],
  },
  {
    title: "취급 상품권",
    limit: "",
    note: null,
    notices: [],
    isStep: false,
    steps: [
      {
        img: '/category_1.png',
        desc:['',"모바일 상품권"]
      },
      {
        img: '/category_2.png',
        desc:['',"문화상품권"]
      },
      {
        img: '/category_3.png',
        desc:['',"기프티콘"]
      },
      {
        img: '/category_4.png',
        desc:['',"각종 상품권"]
      },
    ],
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
        <h2 className="text-center [font-family:var(--font-gmarket-sans),sans-serif]">
          <span className="block text-[clamp(1.7rem,3.6vw,2.6rem)] font-bold tracking-[-0.04em] text-[#121212]">
            비상금 서비스, 복잡하게 기다리지 마세요!
          </span>
          <span className="mt-3 block text-[clamp(2.1rem,5vw,3.4rem)] leading-tight font-bold tracking-[-0.04em] text-[#121212]">
            {brandLetters.map((letter) => (
              <span key={letter.char} style={{ color: letter.color }}>
                {letter.char}
              </span>
            ))}
            에서 도와드립니다.
          </span>
        </h2>
        <p className="mt-6 text-center text-[clamp(1.7rem,3.8vw,2.8rem)] font-bold tracking-[-0.04em] text-[#1565FF] [font-family:var(--font-gmarket-sans),sans-serif]">
          수수료 업계 최저 보장 !
        </p>
        </Fade>

        <div className="mt-12 grid gap-5 sm:mt-14 md:grid-cols-3">
          {cards.map((card, index) => (
            <Fade
              key={card.title}
              inView
              variant="fade"
              delay={index * 0.12}
              className="group rounded-[1.4rem] border border-[#E6EAF2] bg-white px-6 py-8 text-center shadow-[0_10px_30px_rgba(16,40,120,0.06)] transition-[box-shadow,translate] duration-300 hover:-translate-y-2 hover:shadow-[0_18px_40px_rgba(16,40,120,0.14)]"
            >
              <img
                src={card.image}
                alt=""
                className="mx-auto mb-5 h-44 w-auto object-contain transition duration-300 group-hover:scale-105 sm:h-52 md:h-56"
              />
              <h3 className="text-xl font-bold text-[#1565FF] sm:text-2xl [font-family:var(--font-gmarket-sans),sans-serif]">
                {card.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#5C6778] sm:text-lg [font-family:var(--font-noto-sans-kr),sans-serif]">
                <span className="block">{card.lines[0]}</span>
                <span className="block">{card.lines[1]}</span>
              </p>
            </Fade>
          ))}
        </div>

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
            <img src="/icons/call.svg" alt="" className="size-8 shrink-0 sm:size-9" />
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
                alt=""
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
              <div className="rounded-[2rem] border-[6px] border-white bg-white px-5 py-14 text-center shadow-[0_24px_60px_rgba(21,101,255,0.18)] sm:px-12 sm:py-20">
                <h2 className="text-[clamp(2.2rem,5.5vw,3.6rem)] font-bold tracking-[-0.04em] text-[#1565FF] [font-family:var(--font-gmarket-sans),sans-serif]">
                  {process.title}
                </h2>
                <span className="mx-auto mt-4 block h-1.5 w-20 rounded-full bg-[#FFE14A] shadow-[0_4px_12px_rgba(255,225,74,0.7)]" />
                <p className="mt-5 text-[clamp(1.2rem,2.6vw,1.85rem)] font-bold text-[#121212] [font-family:var(--font-noto-sans-kr),sans-serif]">
                  {process.limit}
                </p>
                {process.note ? (
                  <p className="mt-2 text-base font-medium text-[#3D4A5C] sm:text-lg [font-family:var(--font-noto-sans-kr),sans-serif]">
                    {process.note}
                  </p>
                ) : null}
                <div className="mx-auto mt-5 max-w-3xl space-y-1 text-xs  text-[#A3ACB8] sm:text-sm [font-family:var(--font-noto-sans-kr),sans-serif]">
                  {process.notices.map((notice) => (
                    <p key={notice} className="leading-[1.2]">※ {notice}</p>
                  ))}
                </div>

                <ol className="mt-12 flex flex-col items-center gap-10 md:mt-16 md:flex-row md:items-start md:gap-0">
                  {process.steps.flatMap((step, stepIndex) => {
                    const items = [
                      <li key={step.desc[1]} className="flex w-full flex-col items-center md:min-w-0 md:flex-1">
                        <img
                          src={step.img}
                          alt=""
                          className="size-52 object-contain sm:size-64 md:size-72"
                        />
                        <p className="mt-6 leading-snug [font-family:var(--font-noto-sans-kr),sans-serif]">
                          <span className="block text-[clamp(1.05rem,2vw,1.4rem)] font-medium text-[#1A1A1A]">
                            {step.desc[0]}
                          </span>
                          <span className="mt-1 block text-[clamp(1.3rem,2.5vw,1.8rem)] font-bold text-[#1565FF]">
                            {step.desc[1]}
                          </span>
                        </p>
                        {stepIndex < process.steps.length - 1 ? (
                          <span
                            aria-hidden
                            className="mt-8 flex size-12 items-center justify-center rounded-full border-4 border-white bg-[#1565FF] text-white shadow-[0_10px_24px_rgba(21,101,255,0.4)] md:hidden"
                          >
                            <svg viewBox="0 0 20 20" className="size-6 translate-y-px" fill="none">
                              <path
                                d="M4.5 7 10 12.5 15.5 7"
                                stroke="currentColor"
                                strokeWidth="2.4"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                        ) : null}
                      </li>,
                    ];

                    if (process.isStep && stepIndex < process.steps.length - 1) {
                      items.push(
                        <li
                          key={`${step.desc[1]}-next`}
                          aria-hidden
                          className="hidden w-14 shrink-0 items-center justify-center md:flex md:h-72"
                        >
                          <span className="flex size-12 items-center justify-center rounded-full border-4 border-white bg-[#1565FF] text-white shadow-[0_10px_24px_rgba(21,101,255,0.45)]">
                            <svg viewBox="0 0 20 20" className="size-6 translate-x-px" fill="none">
                              <path
                                d="M7 4.5 12.5 10 7 15.5"
                                stroke="currentColor"
                                strokeWidth="2.4"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                        </li>,
                      );
                    }

                    return items;
                  })}
                </ol>
              </div>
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
