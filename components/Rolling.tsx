type RollingProps = {
  text: string;
  hidden?: boolean;
};

const RollingItem = ({ text }: RollingProps) => {
  return (
    <span className="inline-flex shrink-0 items-center">
      <img
        src="/rollingText.png"
        alt="레고티켓"
        width={2134}
        height={80}
        className="h-8 w-auto max-w-none shrink-0 sm:h-10"
      />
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
