import Link from "next/link";
import { ArrowRight, LineChart } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border/60 bg-gradient-to-b from-background via-background to-muted/30">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,theme(colors.emerald.500/0.10),transparent_60%)]" />
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-8 px-6 py-24 text-center sm:py-32">
        <Badge variant="secondary" className="rounded-full px-4 py-1 text-xs font-medium">
          Beta · 2026 Q2 오픈 예정
        </Badge>
        <h1 className="max-w-3xl text-balance text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          당신의 투자 가설,
          <br />
          <span className="bg-gradient-to-r from-emerald-500 to-emerald-700 bg-clip-text text-transparent">
            20년치 TQQQ
          </span>
          로 검증하세요.
        </h1>
        <p className="max-w-2xl text-balance text-lg text-muted-foreground sm:text-xl">
          감(感)으로 매매하지 마세요. 직접 세운 매매 규칙을 지난 20년의
          데이터에 돌려보고, 결과로 말하세요.
        </p>
        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <Link
            href="#waitlist"
            className={buttonVariants({
              size: "lg",
              className: "h-12 px-6 text-base",
            })}
          >
            베타 신청하기
            <ArrowRight className="ml-1 size-4" />
          </Link>
          <Link
            href="#sample"
            className={buttonVariants({
              size: "lg",
              variant: "outline",
              className: "h-12 px-6 text-base",
            })}
          >
            <LineChart className="mr-1 size-4" />
            샘플 백테스트 보기
          </Link>
        </div>
        <p className="text-xs text-muted-foreground">
          신용카드 필요 없음 · 베타 기간 무료
        </p>
      </div>
    </section>
  );
}
