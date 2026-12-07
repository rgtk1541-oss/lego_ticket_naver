import Image from "next/image";
import Link from "next/link";

const logoLetters = [
  { char: "레", color: "#E3000B" },
  { char: "고", color: "#F0B000" },
  { char: "티", color: "#006CB4" },
  { char: "켓", color: "#009640" },
] as const;

const Header = () => {
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-black/5 bg-white/20 backdrop-blur-md">
        <div className="container flex h-[clamp(4.25rem,12vw,8.5rem)] items-center justify-between gap-[clamp(0.5rem,1.5vw,1.75rem)]">
          <Link
            href="/"
            aria-label="레고티켓"
            className="relative block h-[clamp(2.75rem,9vw,6.5rem)] w-[clamp(8.25rem,27vw,19.5rem)] shrink-0"
          >
            <Image
              src="/logo.png"
              alt="레고티켓"
              fill
              preload
              sizes="(max-width: 640px) 160px, (max-width: 1024px) 280px, 312px"
              className="object-contain object-left"
            />
          </Link>

          <div
            aria-label="네이버에서 레고티켓을 검색해보세요"
            className="inline-flex min-w-0 items-center gap-[clamp(0.35rem,0.8vw,0.85rem)] rounded-[8px] border-2 border-[#03C75A] bg-white py-[clamp(3px,0.45vw,10px)] pr-[clamp(8px,1vw,18px)] pl-[clamp(3px,0.4vw,8px)] text-[#191919] transition-colors hover:bg-[#f3fff8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03C75A]"
          >
            <span
              className="grid size-[clamp(1.85rem,4.6vw,3.75rem)] shrink-0 place-items-center rounded-[4px] bg-[#03C75A]"
              aria-hidden
            >
              <svg viewBox="0 0 24 24" className="size-[58%]">
                <path
                  fill="#fff"
                  d="M4.8 4.2h4.15l6.2 8.85V4.2H19.2v15.6h-4.15l-6.2-8.85v8.85H4.8V4.2z"
                />
              </svg>
            </span>
            <span className="min-w-0 text-[clamp(13px,2.35vw,26px)] leading-snug font-medium [font-family:var(--font-noto-sans-kr),sans-serif]">
              ‘
              <span className="text-[1.08em] font-bold tracking-[-0.03em] whitespace-nowrap [font-family:var(--font-gmarket-sans),sans-serif]">
                {logoLetters.map((letter) => (
                  <span
                    key={letter.char}
                    style={{
                      color: letter.color,
                      textShadow: "0 1px 0 rgba(0,0,0,0.22)",
                    }}
                  >
                    {letter.char}
                  </span>
                ))}
              </span>
              ’을 검색해보세요.
            </span>
            <svg
              viewBox="0 0 10 6"
              className="h-[clamp(0.5rem,0.9vw,0.9rem)] w-[clamp(0.75rem,1.3vw,1.3rem)] shrink-0"
              aria-hidden
            >
              <path d="M0 0h10L5 6z" fill="#03C75A" />
            </svg>
          </div>
        </div>
      </header>
 
    </>
  );
};

export default Header;
