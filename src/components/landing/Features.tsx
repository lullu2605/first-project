import { BookMarked, GitCompare, Sparkles, Wand2 } from "lucide-react";

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const features = [
  {
    icon: Wand2,
    title: "가설 정의",
    description:
      "RSI, 이동평균, 변동성, MDD 등 14개 지표를 조합해 매수·매도 규칙을 직접 작성합니다. 코드 없이 폼으로.",
  },
  {
    icon: Sparkles,
    title: "즉시 백테스트",
    description:
      "20년치 일봉을 메모리에 올려둔 엔진이 1초 안에 자산 곡선·승률·MDD·CAGR을 계산해 돌려줍니다.",
  },
  {
    icon: GitCompare,
    title: "시각적 비교",
    description:
      "내 가설 vs Buy & Hold vs 다른 가설을 같은 차트 위에 겹쳐서 봅니다. 차이가 눈에 들어와야 의사결정도 빠릅니다.",
  },
  {
    icon: BookMarked,
    title: "가설 라이브러리",
    description:
      "내가 만든 모든 가설을 저장하고 버전을 관리합니다. 공개 설정으로 동료의 가설도 들여다볼 수 있습니다.",
  },
];

export function Features() {
  return (
    <section
      id="features"
      className="border-b border-border/60 bg-muted/30"
    >
      <div className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Features
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            가설을 만들고, 돌리고, 비교하고, 모아두세요.
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            네 가지 핵심 기능으로 가설 검증의 전체 흐름을 한 자리에서.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {features.map(({ icon: Icon, title, description }) => (
            <Card
              key={title}
              className="border-border/60 bg-card transition-shadow hover:shadow-md"
            >
              <CardHeader className="gap-3">
                <div className="inline-flex size-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <Icon className="size-5" />
                </div>
                <CardTitle className="text-xl">{title}</CardTitle>
                <CardDescription className="text-sm leading-relaxed">
                  {description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
