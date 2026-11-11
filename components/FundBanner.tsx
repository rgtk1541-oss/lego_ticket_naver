import { RiHandCoinLine, RiLineChartLine, RiWallet3Line } from "@remixicon/react";

const brandLetters = [
  { char: "레", color: "#E3000B" },
  { char: "고", color: "#F0B000" },
  { char: "티", color: "#006CB4" },
  { char: "켓", color: "#009640" },
] as const;

const points = [
  {
    icon: RiWallet3Line,
    lines: ["빠른 비상금!", "상담부터 입금까지", "5분이내!"],
  },
  {
    icon: RiLineChartLine,
    lines: ["업계 최고", "무사고", "정식인증업체"],
  },
  {
    icon: RiHandCoinLine,
    lines: ["24시간 언제나!", "부담없이", "상담하세요!"],
  },
] as const;

const BrandName = ({ className = "" }: { className?: string }) => {
  return (
    <span className={className}>
      {brandLetters.map((letter) => (
        <span
          key={letter.char}
          className="[-webkit-text-stroke:2px_#fff] [paint-order:stroke_fill]"
          style={{ color: letter.color }}
        >
          {letter.char}
        </span>
      ))}
    </span>
  );
};

const FundBanner = () => {
  return (
    <section className="relative isolate min-h-screen overflow-hidden bg-[#0C5FEA] py-20 text-white sm:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_18%_0%,rgba(255,226,92,0.42),transparent_36%),radial-gradient(ellipse_at_82%_12%,rgba(255,255,255,0.28),transparent_32%),radial-gradient(ellipse_at_50%_110%,rgba(4,32,110,0.45),transparent_52%)]" />
        <div className="absolute -top-28 -left-20 size-[34rem] rounded-full bg-[#7EBEFF]/25 blur-3xl" />
        <div className="absolute top-8 -right-24 size-[28rem] rounded-full bg-white/15 blur-3xl" />
        <div className="absolute -bottom-32 left-1/4 size-[32rem] rounded-full bg-[#08357A]/50 blur-3xl" />
        <div className="absolute inset-0 bg-[repeating-linear-gradient(118deg,transparent,transparent_22px,rgba(255,255,255,0.045)_22px,rgba(255,255,255,0.045)_23px)]" />
      </div>
      <div className="container relative text-center">
        <h2 className="[font-family:var(--font-gmarket-sans),sans-serif]">
          <span className="block text-[clamp(2.6rem,7vw,4.6rem)] leading-none font-bold tracking-[-0.04em]">
            <BrandName />
          </span>
          <span className="mt-3 block text-[clamp(1.8rem,4.6vw,3.2rem)] leading-tight font-bold tracking-[-0.04em]">
            간편한 나만의 비상금!
          </span>
        </h2>

        <p className="mt-8 text-[clamp(1.15rem,2.4vw,1.7rem)] font-medium [font-family:var(--font-noto-sans-kr),sans-serif]">
          당장 현금이 없어서 곤란하세요?
        </p>
        <p className="mt-2 text-[clamp(1.15rem,2.4vw,1.7rem)] font-medium [font-family:var(--font-noto-sans-kr),sans-serif]">
          <BrandName />의 <span className="font-bold text-[#FFE14A]">비상금마련</span> 서비스를
          이용하세요!
        </p>

        <ul className="mt-12 grid gap-5 sm:mt-16 md:grid-cols-3 md:gap-8">
          {points.map((point) => {
            const Icon = point.icon;
            return (
              <li
                key={point.lines[0]}
                className="rounded-xl bg-white px-6 py-10 text-[#121212] shadow-[0_16px_40px_rgba(8,40,120,0.18)]"
              >
                <Icon className="mx-auto size-16 text-[#1565FF]" aria-hidden />
                <p className="mt-5 text-[clamp(1.25rem,2.2vw,1.7rem)] font-bold [font-family:var(--font-gmarket-sans),sans-serif]">
                  {point.lines[0]}
                </p>
                <p className="mt-3 text-[clamp(1rem,1.8vw,1.25rem)] leading-snug font-medium text-[#3C4858] [font-family:var(--font-noto-sans-kr),sans-serif]">
                  <span className="block">{point.lines[1]}</span>
                  <span className="block">{point.lines[2]}</span>
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default FundBanner;
