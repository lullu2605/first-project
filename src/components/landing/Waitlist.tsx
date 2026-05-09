"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Mail } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Waitlist() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      toast.error("이메일을 입력해 주세요.");
      return;
    }
    if (!EMAIL_RE.test(trimmed)) {
      toast.error("올바른 이메일 형식이 아닙니다.");
      return;
    }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 600));
    console.log("[waitlist] subscribed:", trimmed);
    setSubmitting(false);
    setSubmitted(true);
    setEmail("");
    toast.success("신청이 접수되었습니다. 오픈하면 가장 먼저 알려드릴게요.");
  }

  return (
    <section
      id="waitlist"
      className="border-b border-border/60 bg-background"
    >
      <div className="mx-auto max-w-3xl px-6 py-20 sm:py-28">
        <div className="rounded-3xl border border-border/60 bg-gradient-to-br from-emerald-500/10 via-card to-card p-8 shadow-sm sm:p-12">
          <div className="mx-auto max-w-xl text-center">
            <div className="mx-auto inline-flex size-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
              <Mail className="size-5" />
            </div>
            <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
              가장 먼저 가설을 테스트해 보세요
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              베타가 열리면 신청해주신 분들께 먼저 초대장을 보내드립니다.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mx-auto mt-8 flex max-w-md flex-col gap-2 sm:flex-row"
            >
              <Input
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={submitting || submitted}
                aria-label="이메일"
                className="h-11 flex-1"
              />
              <Button
                type="submit"
                size="lg"
                className="h-11 px-6"
                disabled={submitting || submitted}
              >
                {submitting ? (
                  <>
                    <Loader2 className="mr-1 size-4 animate-spin" />
                    제출 중
                  </>
                ) : submitted ? (
                  <>
                    <CheckCircle2 className="mr-1 size-4" />
                    완료
                  </>
                ) : (
                  "신청하기"
                )}
              </Button>
            </form>
            <p className="mt-3 text-xs text-muted-foreground">
              스팸은 보내지 않습니다. 베타 오픈 알림 1회만 발송됩니다.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
