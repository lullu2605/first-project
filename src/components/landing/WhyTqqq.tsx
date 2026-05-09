import { Activity, CalendarRange, Zap } from "lucide-react";

const reasons = [
  {
    icon: Activity,
    title: "변동성이 곧 신호다",
    body: "3배 레버리지 ETF는 등락폭이 크기 때문에 가설 간 성능 차이가 또렷하게 드러납니다. 좋은 규칙과 어설픈 규칙을 가르는 가장 가혹한 시험대.",
  },
  {
    icon: CalendarRange,
    title: "20년, 모든 시장 사이클",
    body: "2010년 상장 이후 닷컴 버블의 잔재, 양적완화, 코로나 폭락, 금리 인상 사이클까지 — 한 종목으로 거의 모든 거시 환경을 통과합니다.",
  },
  {
    icon: Zap,
    title: "결과가 1초 안에",
    body: "일봉 5,000개 분량의 데이터를 메모리에 미리 올려둡니다. 가설을 바꿔가며 즉시 백테스트, 즉시 비교.",
  },
];

export function WhyTqqq() {
  return (
    <section id="why" className="border-b border-border/60 bg-background">
      <div className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Why TQQQ
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            왜 하필 TQQQ인가요?
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            가설 검증의 목적은 &ldquo;어디서나 통하는 규칙&rdquo;을 찾는 것입니다.
            가장 거친 종목에서 살아남는 규칙이라면, 다른 곳에서도 통할 가능성이 높습니다.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {reasons.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="inline-flex size-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <Icon className="size-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
