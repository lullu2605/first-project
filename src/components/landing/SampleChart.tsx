"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  XAxis,
  YAxis,
} from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { sampleStats, sampleTqqqSeries } from "@/lib/sample-data";

const chartConfig = {
  buyAndHold: {
    label: "Buy & Hold",
    color: "var(--chart-2)",
  },
  hypothesis: {
    label: "내 가설",
    color: "#10b981",
  },
} satisfies ChartConfig;

function StatTile({
  label,
  value,
  tone = "default",
}: {
  label: string;
  value: string;
  tone?: "default" | "good" | "bad";
}) {
  const toneClass =
    tone === "good"
      ? "text-emerald-600 dark:text-emerald-400"
      : tone === "bad"
        ? "text-rose-600 dark:text-rose-400"
        : "text-foreground";
  return (
    <div className="rounded-xl border border-border/60 bg-card p-4">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className={`mt-1 font-mono text-xl font-semibold ${toneClass}`}>
        {value}
      </p>
    </div>
  );
}

export function SampleChart() {
  return (
    <section
      id="sample"
      className="border-b border-border/60 bg-muted/30"
    >
      <div className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Sample Backtest
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            한 가설이 어떻게 보일지, 미리 보기
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            아래는 RSI 기반 진입 + 변동성 손절 가설을 2010~2025 TQQQ에 돌린{" "}
            <em className="not-italic font-medium text-foreground">예시</em>입니다.
            실제 베타에서는 이 화면을 사용자가 직접 만듭니다.
          </p>
        </div>

        <Card className="mt-12 border-border/60">
          <CardHeader>
            <CardTitle>가상의 RSI 가설 vs Buy &amp; Hold</CardTitle>
            <CardDescription>
              초기 자본 100을 동일하게 시작했다고 가정한 자산 곡선
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={chartConfig}
              className="aspect-[16/9] w-full"
            >
              <LineChart
                data={sampleTqqqSeries}
                margin={{ top: 8, right: 12, bottom: 4, left: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="date"
                  tickMargin={8}
                  minTickGap={32}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `${v}`}
                  width={48}
                />
                <ChartTooltip
                  content={
                    <ChartTooltipContent
                      labelFormatter={(label) => label}
                      indicator="line"
                    />
                  }
                />
                <ChartLegend content={<ChartLegendContent />} />
                <Line
                  dataKey="buyAndHold"
                  type="monotone"
                  stroke="var(--color-buyAndHold)"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  dataKey="hypothesis"
                  type="monotone"
                  stroke="var(--color-hypothesis)"
                  strokeWidth={2.5}
                  dot={false}
                />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatTile
            label="CAGR (내 가설)"
            value={`${sampleStats.cagrHypothesis}%`}
            tone="good"
          />
          <StatTile
            label="CAGR (Buy & Hold)"
            value={`${sampleStats.cagrBuyHold}%`}
          />
          <StatTile
            label="MDD (내 가설)"
            value={`${sampleStats.maxDrawdownHypothesis}%`}
            tone="bad"
          />
          <StatTile
            label="승률"
            value={`${sampleStats.winRate}% (${sampleStats.totalTrades}건)`}
          />
        </div>

        <p className="mt-4 text-center text-xs text-muted-foreground">
          ※ 위 차트와 수치는 UI 시연용 예시 데이터입니다. 실제 시장 결과를
          나타내지 않습니다.
        </p>
      </div>
    </section>
  );
}
