import Link from "next/link";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 .5C5.73.5.66 5.58.66 11.85c0 5.02 3.25 9.27 7.76 10.77.57.1.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.16.69-3.83-1.34-3.83-1.34-.52-1.31-1.27-1.66-1.27-1.66-1.04-.71.08-.69.08-.69 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.34.95.1-.74.4-1.25.72-1.54-2.52-.29-5.18-1.26-5.18-5.62 0-1.24.44-2.26 1.17-3.06-.12-.29-.51-1.45.11-3.03 0 0 .96-.31 3.15 1.17.91-.25 1.89-.38 2.86-.38.97 0 1.95.13 2.86.38 2.19-1.48 3.15-1.17 3.15-1.17.62 1.58.23 2.74.11 3.03.73.8 1.17 1.82 1.17 3.06 0 4.37-2.66 5.32-5.2 5.61.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.66.79.55 4.51-1.5 7.76-5.75 7.76-10.77C23.34 5.58 18.27.5 12 .5z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-background">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-12 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-semibold">TQQQ Lab</p>
          <p className="mt-1 text-sm text-muted-foreground">
            가설로 말하는 투자.
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
          <Link href="#why" className="transition-colors hover:text-foreground">
            Why TQQQ
          </Link>
          <Link
            href="#features"
            className="transition-colors hover:text-foreground"
          >
            Features
          </Link>
          <Link href="#how" className="transition-colors hover:text-foreground">
            How it works
          </Link>
          <Link
            href="#sample"
            className="transition-colors hover:text-foreground"
          >
            Sample
          </Link>
          <Link
            href="#waitlist"
            className="transition-colors hover:text-foreground"
          >
            Waitlist
          </Link>
        </nav>

        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <GithubIcon className="size-4" />
          GitHub
        </a>
      </div>

      <div className="border-t border-border/60">
        <div className="mx-auto max-w-5xl px-6 py-6 text-xs text-muted-foreground">
          <p>
            ※ 본 서비스는 교육·연구 목적이며, 어떠한 종목에 대한 투자 권유가
            아닙니다. 모든 투자 결정과 그에 따른 결과는 본인에게 있습니다.
          </p>
          <p className="mt-2">
            © {new Date().getFullYear()} TQQQ Lab. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
