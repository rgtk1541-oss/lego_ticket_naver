type RollingProps = {
  text: string;
  hidden?: boolean;
};

const RollingItem = ({ text }: RollingProps) => {
  return (
    <span className="inline-flex shrink-0 items-center gap-6 pr-10 sm:gap-8 sm:pr-14">
      <span className="text-[clamp(0.95rem,2vw,1.35rem)] font-bold tracking-[-0.03em] whitespace-nowrap text-[#FFE14A] [font-family:var(--font-gmarket-sans),sans-serif]">
        {text}
      </span>
      <img src="/logo.png" alt="" className="h-8 w-auto shrink-0 sm:h-10" />
    </span>
  );
};

const Rolling = ({ text, hidden = false }: RollingProps) => {
  const group = (prefix: string) =>
    Array.from({ length: 6 }, (_, index) => (
      <RollingItem key={`${prefix}-${index}`} text={text} />
    ));

  return (
    <div className="relative  bg-[#1565FF]">
      <div className="overflow-hidden py-3 sm:py-3.5">
        <div className="flex w-max animate-rolling-left motion-reduce:animate-none">
          <div className="flex">{group("a")}</div>
          <div className="flex" aria-hidden>
            {group("b")}
          </div>
        </div>
      </div>
      {hidden ? null : (
        <span
          aria-hidden
          className="absolute top-full left-1/2 -translate-x-1/2 border-x-[16px] border-t-[14px] border-x-transparent border-t-[#1565FF]"
        />
      )}
    </div>
  );
};

export default Rolling;
