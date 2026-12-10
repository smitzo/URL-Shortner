import Link from "next/link";
import {
  ArrowRightIcon,
  ChartBarIcon,
  CheckIcon,
  LinkIcon,
  LockClosedIcon,
  NoSymbolIcon,
  QrCodeIcon,
  ShieldCheckIcon,
  SwatchIcon,
  TagIcon
} from "@heroicons/react/24/outline";
import { ProductMock } from "@/features/landing/product-mock";

const focusRing = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";
const proof = ["Free QR codes, no account", "Unsafe destinations blocked", "Analytics behind an admin key"];

const features = [
  {
    id: "links",
    icon: ChartBarIcon,
    eyebrow: "Links + analytics",
    title: "Short links that report back.",
    text: "Pick a custom code, add colour-coded tags and follow daily clicks, referrers, browsers and devices. Export every click as CSV.",
    points: ["Custom codes and expiry dates", "Daily clicks and referrers", "CSV export and audit trail"]
  },
  {
    id: "qr",
    icon: QrCodeIcon,
    eyebrow: "QR studio",
    title: "Print-ready QR codes, made on your device.",
    text: "Paste a URL, choose Classic, Navy or Forest and download a 1,024 px PNG or a scalable SVG. Nothing is uploaded, even offline.",
    points: ["PNG and SVG exports", "Three tested colour presets", "Free, with no account"],
    highlight: true
  },
  {
    id: "security",
    icon: ShieldCheckIcon,
    eyebrow: "Abuse + security controls",
    title: "Guardrails on every redirect.",
    text: "Localhost and private-network targets are refused, reserved paths stay reserved and creation is rate limited. Disable a link and it stops redirecting at once.",
    points: ["Private-network targets blocked", "Rate-limited link creation", "Admin key per link"]
  }
] as const;

export function LandingPage() {
  return (
    <div className="min-h-screen bg-[#09090b] text-white">
      <a href="#main-content" className="sr-only z-50 rounded-md bg-white p-3 text-ink-950 focus:not-sr-only focus:absolute focus:left-4 focus:top-4">
        Skip to content
      </a>

      <header className="relative z-20 mx-auto flex max-w-[1360px] items-center justify-between gap-4 px-5 py-5 sm:px-8 lg:px-10">
        <Link href="/" aria-label="Shortner home" className={`flex items-center gap-2.5 rounded-md text-[22px] font-semibold tracking-[-1px] outline-white ${focusRing}`}>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-ink-950"><LinkIcon className="h-[18px] w-[18px]" aria-hidden="true" /></span>
          Shortner
        </Link>
        <nav aria-label="Landing" className="hidden items-center gap-8 text-sm text-white/60 md:flex">
          <a href="#links" className={`rounded transition-colors hover:text-white outline-white ${focusRing}`}>Analytics</a>
          <a href="#qr" className={`rounded transition-colors hover:text-white outline-white ${focusRing}`}>QR studio</a>
          <a href="#security" className={`rounded transition-colors hover:text-white outline-white ${focusRing}`}>Security</a>
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/links" className={`hidden rounded-lg px-3 py-2 text-sm text-white/70 transition-colors hover:text-white outline-white sm:block ${focusRing}`}>Dashboard</Link>
          <Link href="/links" className={`inline-flex min-h-10 items-center gap-2 rounded-lg bg-violet-300 px-4 text-sm font-semibold text-ink-950 transition-colors hover:bg-violet-200 outline-violet-300 ${focusRing}`}>
            Shorten a link
            <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </header>

      <main id="main-content">
        <section className="relative isolate -mt-20 overflow-hidden pt-20" aria-labelledby="landing-heading">
          <div className="landing-dots absolute inset-0 -z-10" aria-hidden="true" />
          <div className="absolute -left-40 top-10 -z-10 h-[480px] w-[480px] rounded-full bg-fuchsia-500/[0.07] blur-[120px]" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-[1360px] items-center gap-14 px-5 pb-24 pt-10 sm:px-8 lg:min-h-[max(820px,calc(100svh-80px))] lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:px-10 lg:pb-16 lg:pt-4 xl:gap-16">
            <div className="min-w-0 motion-safe:animate-rise">
              <p className="inline-flex items-center gap-2 rounded-full border border-violet-300/25 bg-violet-300/10 px-3 py-1.5 text-xs font-semibold text-violet-200">
                <span className="h-1.5 w-1.5 rounded-full bg-violet-300" aria-hidden="true" />
                Links · QR codes · Click analytics
              </p>
              <h1 id="landing-heading" className="mt-7 text-[52px] font-semibold leading-[0.98] tracking-[-0.045em] sm:text-7xl lg:text-[68px] xl:text-[84px]">
                Shorten it.
                <br />
                Share it.
                <br />
                <span className="text-violet-300">See every click.</span>
              </h1>
              <p className="mt-7 max-w-[540px] text-lg leading-8 text-white/60">
                Turn long URLs into tagged short links and print-ready QR codes, then follow every click by referrer and device. Unsafe destinations never get a redirect.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/links" className={`inline-flex h-12 items-center gap-2 rounded-lg bg-violet-300 px-6 text-[15px] font-semibold text-ink-950 shadow-[0_16px_50px_rgba(196,181,253,.18)] transition-colors hover:bg-violet-200 outline-violet-300 ${focusRing}`}>
                  <LinkIcon className="h-4 w-4" aria-hidden="true" />
                  Shorten a link
                </Link>
                <Link href="/qr" className={`inline-flex h-12 items-center gap-2 rounded-lg border border-white/15 px-6 text-[15px] font-medium text-white/85 transition-colors hover:bg-white/10 outline-white ${focusRing}`}>
                  <QrCodeIcon className="h-4 w-4" aria-hidden="true" />
                  Make a QR code
                </Link>
              </div>
              <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-3" aria-label="Highlights">
                {proof.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-[13px] text-white/50">
                    <CheckIcon className="h-4 w-4 text-violet-300" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="min-w-0 motion-safe:animate-rise motion-safe:[animation-delay:120ms]">
              <ProductMock />
            </div>
          </div>
        </section>

        <section id="features" aria-labelledby="features-heading" className="bg-[#fafafa] px-5 py-20 text-ink-950 sm:px-8 lg:px-10 lg:py-28">
          <div className="mx-auto max-w-[1360px]">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-violet-700">One small workspace</p>
              <h2 id="features-heading" className="mt-3 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">From long URL to measured link.</h2>
              <p className="mt-4 text-base leading-7 text-slate-600">Everything a campaign needs before it goes on a poster, a newsletter or a slide, and nothing it doesn’t.</p>
            </div>
            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {features.map(({ id, icon: Icon, eyebrow, title, text, points, ...rest }) => {
                const dark = "highlight" in rest;
                return (
                  <article id={id} key={id} className={`scroll-mt-8 rounded-2xl border p-7 ${dark ? "border-ink-950 bg-ink-950 text-white" : "border-slate-200 bg-white"}`}>
                    <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${dark ? "bg-violet-300 text-ink-950" : "bg-violet-50 text-violet-700"}`}>
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <p className={`mt-7 text-xs font-semibold uppercase tracking-[0.14em] ${dark ? "text-violet-200" : "text-slate-500"}`}>{eyebrow}</p>
                    <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em]">{title}</h3>
                    <p className={`mt-3 text-sm leading-6 ${dark ? "text-white/65" : "text-slate-600"}`}>{text}</p>
                    <ul className="mt-6 space-y-2.5">
                      {points.map((point) => (
                        <li key={point} className="flex items-center gap-2.5 text-sm">
                          <CheckIcon className={`h-4 w-4 shrink-0 ${dark ? "text-violet-300" : "text-violet-600"}`} aria-hidden="true" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
            <dl className="mt-5 grid gap-5 rounded-2xl border border-slate-200 bg-white p-7 sm:grid-cols-3">
              {[
                { icon: TagIcon, term: "Colour-coded tags", detail: "The same tag keeps the same colour everywhere." },
                { icon: SwatchIcon, term: "Scan-tested exports", detail: "QR artwork is decoded independently in tests." },
                { icon: NoSymbolIcon, term: "Instant disable", detail: "A disabled link answers 410 instead of redirecting." }
              ].map(({ icon: Icon, term, detail }) => (
                <div key={term} className="flex gap-3">
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-slate-500" aria-hidden="true" />
                  <div>
                    <dt className="text-sm font-semibold">{term}</dt>
                    <dd className="mt-1 text-sm leading-6 text-slate-600">{detail}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section aria-labelledby="cta-heading" className="px-5 py-20 sm:px-8 lg:px-10">
          <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div>
              <h2 id="cta-heading" className="max-w-2xl text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">Your next link is one paste away.</h2>
              <p className="mt-3 flex items-center gap-2 text-sm text-white/55"><LockClosedIcon className="h-4 w-4" aria-hidden="true" />QR codes are generated in your browser.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/links" className={`inline-flex h-12 items-center gap-2 rounded-lg bg-white px-6 text-[15px] font-semibold text-ink-950 transition-colors hover:bg-white/90 outline-white ${focusRing}`}>
                Shorten a link
                <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/qr" className={`inline-flex h-12 items-center gap-2 rounded-lg border border-white/15 px-6 text-[15px] font-medium text-white/85 transition-colors hover:bg-white/10 outline-white ${focusRing}`}>
                Make a QR code
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 px-5 py-8 text-sm text-white/45 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-[1360px] flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <span className="flex items-center gap-2 text-white/70">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-ink-950"><LinkIcon className="h-3.5 w-3.5" aria-hidden="true" /></span>
            Shortner
          </span>
          <nav aria-label="Footer" className="flex flex-wrap gap-5">
            <Link href="/links" className={`rounded hover:text-white outline-white ${focusRing}`}>Links</Link>
            <Link href="/qr" className={`rounded hover:text-white outline-white ${focusRing}`}>QR codes</Link>
            <a href="#security" className={`rounded hover:text-white outline-white ${focusRing}`}>Security</a>
          </nav>
          <span>Short links, QR codes and click analytics.</span>
        </div>
      </footer>
    </div>
  );
}
