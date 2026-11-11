import { Suspense } from "react";
import { io } from "next/cache";

const brandLetters = [
  { char: "레", color: "#E3000B" },
  { char: "고", color: "#F0B000" },
  { char: "티", color: "#006CB4" },
  { char: "켓", color: "#009640" },
] as const;

const surnames = [
  "김",
  "이",
  "박",
  "최",
  "정",
  "강",
  "조",
  "윤",
  "장",
  "임",
  "한",
  "오",
  "서",
  "신",
  "권",
  "황",
  "안",
  "송",
  "전",
  "홍",
] as const;

const amounts = [50000, 100000, 200000, 300000, 500000, 1000000, 1200000, 1500000] as const;
const statuses = ["입금확인완료", "대기중"] as const;

type StatusRow = {
  id: number;
  surname: (typeof surnames)[number];
  amount: (typeof amounts)[number];
  status: (typeof statuses)[number];
};

const createRandom = (seed: number) => {
  let value = seed >>> 0;
  return () => {
    value = (value + 0x6d2b79f5) | 0;
    let next = Math.imul(value ^ (value >>> 15), 1 | value);
    next = (next + Math.imul(next ^ (next >>> 7), 61 | next)) ^ next;
    return ((next ^ (next >>> 14)) >>> 0) / 4294967296;
  };
};

const seoulToday = () => {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const year = parts.find((part) => part.type === "year")?.value ?? "0000";
  const month = parts.find((part) => part.type === "month")?.value ?? "01";
  const day = parts.find((part) => part.type === "day")?.value ?? "01";
  return `${year}-${month}-${day}`;
};

const buildRows = (date: string): StatusRow[] => {
  const seed = [...date].reduce((sum, char) => (sum * 33 + char.charCodeAt(0)) >>> 0, 7);
  const random = createRandom(seed);
  const statusList: StatusRow["status"][] = [
    ...Array.from({ length: 4 }, () => "대기중" as const),
    ...Array.from({ length: 16 }, () => "입금확인완료" as const),
  ];

  for (let index = statusList.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(random() * (index + 1));
    [statusList[index], statusList[swap]] = [statusList[swap], statusList[index]];
  }

  return Array.from({ length: 20 }, (_, id) => ({
    id,
    surname: surnames[Math.floor(random() * surnames.length)],
    amount: amounts[Math.floor(random() * amounts.length)],
    status: statusList[id],
  }));
};

const StatusMark = ({ status }: { status: StatusRow["status"] }) => {
  if (status === "입금확인완료") {
    return (
      <span className="inline-flex items-center justify-center gap-1.5 font-bold text-[#16A34A]">
        <svg viewBox="0 0 20 20" className="size-4 shrink-0 sm:size-5" aria-hidden>
          <circle cx="10" cy="10" r="9" fill="currentColor" />
          <path
            d="M6 10.2 8.6 12.8 14 7.4"
            fill="none"
            stroke="#fff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        입금확인완료
      </span>
    );
  }

  return (
    <span className="inline-flex items-center justify-center gap-1.5 font-bold text-[#E0A100]">
      <svg viewBox="0 0 20 20" className="size-4 shrink-0 sm:size-5" aria-hidden>
        <circle cx="10" cy="10" r="9" fill="currentColor" />
        <path d="M10 5.2v6.2" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
        <circle cx="10" cy="14.4" r="1.1" fill="#fff" />
      </svg>
      대기중
    </span>
  );
};

const StatusList = ({ rows, date, hidden = false }: { rows: StatusRow[]; date: string; hidden?: boolean }) => {
  return (
    <div aria-hidden={hidden || undefined}>
      {rows.map((row) => (
        <div
          key={`${hidden ? "b" : "a"}-${row.id}`}
          className="grid h-14 grid-cols-[minmax(0,1.6fr)_minmax(0,0.7fr)_minmax(0,1fr)] items-center border-b border-[#EEF2F8] px-3 text-center text-[clamp(0.78rem,1.5vw,1.05rem)] text-[#2A3340] sm:px-6"
        >
          <span className="truncate font-medium">
            [{row.surname}**]{row.amount.toLocaleString("ko-KR")}원 상담접수완료
          </span>
          <span>{date}</span>
          <StatusMark status={row.status} />
        </div>
      ))}
    </div>
  );
};

const StatusRoll = async () => {
  await io();
  const date = seoulToday();
  const rows = buildRows(date);

  return (
    <div className="h-[24.5rem] overflow-hidden [font-family:var(--font-noto-sans-kr),sans-serif]">
      <div className="status-roll">
        <StatusList rows={rows} date={date} />
        <StatusList rows={rows} date={date} hidden />
      </div>
    </div>
  );
};

const LiveStatus = () => {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="container">
        <h2 className="text-center [font-family:var(--font-gmarket-sans),sans-serif]">
          <span className="block text-[clamp(2.2rem,5.5vw,3.6rem)] leading-none font-bold tracking-[-0.04em]">
            {brandLetters.map((letter) => (
              <span key={letter.char} style={{ color: letter.color }}>
                {letter.char}
              </span>
            ))}
          </span>
          <span className="mt-3 block text-[clamp(1.7rem,4vw,2.8rem)] font-bold tracking-[-0.04em] text-[#121212]">
            실시간 진행현황
          </span>
        </h2>

        <div className="mx-auto mt-10 max-w-5xl overflow-hidden rounded-[1.6rem] border border-[#E6EAF2] bg-white shadow-[0_18px_50px_rgba(21,101,255,0.12)] sm:mt-14">
          <div className="grid grid-cols-[minmax(0,1.6fr)_minmax(0,0.7fr)_minmax(0,1fr)] bg-[#1565FF] px-3 py-4 text-center text-[clamp(0.95rem,1.8vw,1.25rem)] font-bold text-white sm:px-6 sm:py-5 [font-family:var(--font-gmarket-sans),sans-serif]">
            <span>접수정보</span>
            <span>접수일</span>
            <span>진행상태</span>
          </div>
          <style>{`
            @keyframes status-up {
              from { transform: translateY(0); }
              to { transform: translateY(-50%); }
            }
            .status-roll { animation: status-up 36s steps(20) infinite; }
            @media (prefers-reduced-motion: reduce) {
              .status-roll { animation: none; }
            }
          `}</style>
          <Suspense fallback={<div className="h-[24.5rem] bg-white" />}>
            <StatusRoll />
          </Suspense>
        </div>
      </div>
    </section>
  );
};

export default LiveStatus;
