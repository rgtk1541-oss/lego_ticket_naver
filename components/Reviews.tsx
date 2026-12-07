import Fade from "@/components/Fade";
import Image from "next/image";

const reviews = [
  {
    title: "너무 친절하세요.",
    body: "밤늦게 급하게 문의드려서 걱정했는데 전화로 안내를 잘 받았어요~! 하나하나 상세하고 쉽게 알려주셔서 감사했습니다.",
    avatar: "/users/user-1.svg",
  },
  {
    title: "진짜 빨라요!",
    body: "걱정반 기대반으로 문의드렸는데 정말 문의부터 입금까지 초고속이네요! 친구들에게도 잔뜩 추천중입니다.",
    avatar: "/users/user-2.svg",
  },
  {
    title: "편리합니다.",
    body: "다른 업체도 이용해봤는데 확실히 레고티켓의 수수료가 저렴하네요. 앞으로도 급한 비상금은 레고티켓에서 이용할게요! 강력추천~!",
    avatar: "/users/user-3.svg",
  },
  {
    title: "믿을 수 있어요.",
    body: "역시 후기가 좋은 곳은 믿을 수 있네요. 처음부터 레고티켓을 이용하길 잘했어요! 기다릴 필요 없어서 너무 좋았어요. 감사합니다!",
    avatar: "/users/user-4.svg",
  },
] as const;

const Stars = () => {
  return (
    <span className="inline-flex shrink-0 gap-0.5" aria-label="별 5개">
      {Array.from({ length: 5 }, (_, index) => (
        <svg key={index} viewBox="0 0 20 20" className="size-4 text-[#FFC107] sm:size-5 min-[1400px]:size-6" aria-hidden>
          <path
            fill="currentColor"
            d="m10 1.8 2.1 4.3 4.7.7-3.4 3.3.8 4.7L10 12.6 5.8 14.8l.8-4.7L3.2 6.8l4.7-.7L10 1.8Z"
          />
        </svg>
      ))}
    </span>
  );
};

const Reviews = () => {
  return (
    <section className="reviews relative bg-[#d7f2ff] text-[#12325C] min-[1400px]:text-white">
      <style>{`
        .reviews-shot {
          display: block;
          width: 100%;
          height: 12rem;
          object-fit: cover;
          object-position: 22% center;
        }
        .reviews-copy {
          position: relative;
          padding: 1.25rem 1rem 1.75rem;
        }
        @media (min-width: 640px) {
          .reviews-shot { height: 18rem; }
          .reviews-copy { padding: 2.5rem clamp(1.25rem, 2.5vw, 4rem); }
        }
        @media (min-width: 1400px) {
          .reviews-shot {
            position: absolute;
            inset: 0;
            height: 100%;
            object-position: left center;
          }
          .reviews { min-height: calc(100vw / 2.098); }
          .reviews-copy {
            display: flex;
            align-items: center;
            width: 44%;
            min-height: calc(100vw / 2.098);
            margin-left: auto;
            padding: 1.5rem clamp(2rem, 2.5vw, 4rem) 1.5rem 0.75rem;
          }
        }
      `}</style>
      <img src="/bg2.png" alt="레고티켓" className="reviews-shot" />
      <div className="reviews-copy">
        <div className="w-full">
          <div className="text-center [font-family:var(--font-noto-sans-kr),sans-serif] min-[1400px]:text-left min-[1400px]:[text-shadow:0_2px_12px_rgba(0,40,120,0.55)]">
            <p className="flex items-center justify-center gap-3 text-[clamp(1.2rem,1.6vw,1.7rem)] font-medium min-[1400px]:justify-start">
              <Image
                src="/logo.png"
                alt="레고티켓"
                width={2172}
                height={724}
                className="h-10 w-auto drop-shadow-[0_6px_12px_rgba(0,40,120,0.28)] min-[1400px]:h-12"
              />
              이용 고객님들의
            </p>
            <h2 className="mt-1 text-[clamp(2rem,3.4vw,3.2rem)] font-bold tracking-[-0.04em] [font-family:var(--font-gmarket-sans),sans-serif]">
              <span className="underline">감사한 후기 </span>모음
            </h2>
            <p className="mt-2 text-[clamp(1.05rem,1.5vw,1.35rem)] leading-snug font-medium">
              타업체들의 과대광고에 속지마세요!
              <br />
              업계 1위 <span className="underline">레고티켓</span>에 문의주세요.
            </p>
          </div>

          <ul className="mt-8 flex flex-col gap-5 min-[1400px]:mt-6 min-[1400px]:gap-4">
          {reviews.map((review, index) => (
            <li key={review.title}>
              <Fade
                inView
                variant="fade-right"
                delay={index * 0.15}
                className="relative rounded-2xl bg-white px-4 py-4 text-[#1A1A1A] shadow-[0_14px_34px_rgba(10,30,90,0.22)] sm:px-5 sm:py-5 min-[1400px]:px-6 min-[1400px]:py-4"
              >
              <span
                aria-hidden
                className="absolute top-7 -left-1.5 size-3.5 rotate-45 bg-white"
              />
              <div className="flex items-center justify-between gap-2 sm:gap-4">
                <div className="flex min-w-0 items-center gap-2.5 sm:gap-3.5">
                  <img
                    src={review.avatar}
                    alt="레고티켓"
                    className="size-9 shrink-0 rounded-full object-cover sm:size-11 min-[1400px]:size-12"
                  />
                  <p className="truncate text-base font-bold sm:text-[clamp(1.15rem,1.5vw,1.45rem)] [font-family:var(--font-gmarket-sans),sans-serif]">
                    {review.title}
                  </p>
                </div>
                <Stars />
              </div>
              <p className="mt-3 text-[clamp(0.95rem,1.15vw,1.1rem)] leading-relaxed text-[#4A5568] [font-family:var(--font-noto-sans-kr),sans-serif]">
                {review.body}
              </p>
              </Fade>
            </li>
          ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
