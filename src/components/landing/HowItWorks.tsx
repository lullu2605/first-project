const steps = [
  {
    step: "01",
    title: "가설을 적습니다",
    body: "예: “RSI(14)가 30 이하일 때 매수, 70 이상이면 절반 매도”처럼 자연어에 가까운 폼으로 규칙을 작성합니다.",
  },
  {
    step: "02",
    title: "백테스트를 실행합니다",
    body: "지난 20년치 TQQQ 일봉에 가설을 그대로 적용해 매매 시점·자산 변화·MDD·승률을 계산합니다.",
  },
  {
    step: "03",
    title: "결과를 비교·공유합니다",
    body: "Buy & Hold나 내 다른 가설과 같은 차트 위에 겹쳐 봅니다. 마음에 들면 라이브러리에 저장해두고, 필요하면 링크로 공유합니다.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="border-b border-border/60 bg-background">
      <div className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            How it works
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            세 단계면 충분합니다
          </h2>
        </div>
        <ol className="mt-12 grid gap-6 sm:grid-cols-3">
          {steps.map(({ step, title, body }) => (
            <li
              key={step}
              className="relative rounded-2xl border border-border/60 bg-card p-6"
            >
              <span className="font-mono text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                {step}
              </span>
              <h3 className="mt-3 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
