import QRCode from "qrcode";
import { ArrowDownTrayIcon, CheckIcon, ClipboardDocumentIcon, LinkIcon, ShieldExclamationIcon } from "@heroicons/react/24/outline";
import { Tag } from "@/components/ui/tag";
import { cn } from "@/lib/cn";

const dailyClicks = [212, 248, 231, 296, 354, 318, 402, 468, 431, 512, 588, 547, 664, 742];
const referrers = [
  { name: "linkedin.com", share: 38 },
  { name: "QR scan · direct", share: 27 },
  { name: "newsletter", share: 21 },
  { name: "instagram.com", share: 14 }
];
const devices = [
  { name: "Mobile", share: 64, tone: "bg-violet-500" },
  { name: "Desktop", share: 31, tone: "bg-ink-950" },
  { name: "Tablet", share: 5, tone: "bg-slate-300" }
];
const swatches = [
  { name: "Classic", tone: "bg-black" },
  { name: "Navy", tone: "bg-[#112647]", selected: true },
  { name: "Forest", tone: "bg-[#075c48]" }
];

/** Builds one SVG path from a real QR matrix so the illustration stays scannable. */
function qrPath(payload: string) {
  const { modules } = QRCode.create(payload, { errorCorrectionLevel: "M" });
  const commands: string[] = [];
  for (let row = 0; row < modules.size; row += 1) {
    for (let column = 0; column < modules.size; column += 1) {
      if (modules.get(row, column)) commands.push(`M${column} ${row}h1v1h-1z`);
    }
  }
  return { size: modules.size, d: commands.join("") };
}

function chartPaths(values: number[], width: number, height: number) {
  const max = Math.max(...values);
  const min = Math.min(...values) * 0.55;
  const step = width / (values.length - 1);
  const points = values.map((value, index) => [index * step, height - ((value - min) / (max - min)) * height] as const);
  const line = points.map(([x, y], index) => `${index ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  return { line, area: `${line} L${width} ${height} L0 ${height} Z`, last: points[points.length - 1] };
}

export function ProductMock() {
  const qr = qrPath("https://sho.rt/launch");
  const chart = chartPaths(dailyClicks, 360, 112);
  const total = dailyClicks.reduce((sum, value) => sum + value, 0);

  return (
    <div className="relative" aria-label="Sample Shortner workspace" role="img">
      <div className="pointer-events-none absolute -inset-10 rounded-full bg-violet-500/[0.13] blur-3xl" aria-hidden="true" />
      <div className="relative rounded-[26px] border border-white/10 bg-white/[0.04] p-2.5 shadow-[0_40px_120px_rgba(0,0,0,.55)] sm:p-3">
        <div className="overflow-hidden rounded-[18px] bg-[#fafafa] text-ink-950">
          <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3 sm:px-5">
            <div className="flex min-w-0 items-center gap-2 text-[13px]">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink-950 text-white"><LinkIcon className="h-3.5 w-3.5" /></span>
              <span className="font-semibold">Shortner</span>
              <span className="text-slate-300">/</span>
              <span className="truncate text-slate-500">Links</span>
            </div>
            <span className="shrink-0 rounded-md border border-slate-200 px-2 py-0.5 text-[11px] text-slate-500">Sample data</span>
          </div>

          <div className="space-y-3 p-3 sm:p-4">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3 rounded-xl border border-slate-200 bg-white p-4 shadow-soft">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-base font-semibold text-white">A</span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xl font-semibold tracking-[-0.5px] sm:text-[23px]">sho.rt/launch</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 text-slate-500"><ClipboardDocumentIcon className="h-3.5 w-3.5" /></span>
                  <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-200">active</span>
                </div>
                <p className="mt-1 truncate text-[13px] text-slate-500">↳ acme.studio/spring-launch?utm_source=poster</p>
              </div>
              <div className="flex flex-wrap gap-1.5"><Tag label="launch" /><Tag label="print" /><Tag label="poster" /></div>
            </div>

            <div className="grid gap-3 sm:grid-cols-[1.45fr_1fr]">
              <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-soft">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-slate-500">Clicks · last 14 days</p>
                    <p className="mt-1 flex items-baseline gap-2">
                      <span className="text-[34px] font-semibold leading-none tracking-[-1.5px]">{total.toLocaleString("en-US")}</span>
                      <span className="rounded-md bg-violet-50 px-1.5 py-0.5 text-xs font-semibold text-violet-700">+24%</span>
                    </p>
                  </div>
                  <span className="flex items-center gap-1.5 rounded-full bg-slate-50 px-2 py-1 text-[11px] font-medium text-slate-600"><span className="h-1.5 w-1.5 rounded-full bg-violet-500" />Live</span>
                </div>
                <svg viewBox="0 0 360 120" className="mt-4 h-[118px] w-full overflow-visible" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="landing-click-fill" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.32" />
                      <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  {[0, 40, 80].map((y) => <line key={y} x1="0" x2="360" y1={y + 4} y2={y + 4} stroke="#f0f0f0" strokeWidth="1" />)}
                  <path d={chart.area} transform="translate(0 6)" fill="url(#landing-click-fill)" />
                  <path d={chart.line} transform="translate(0 6)" fill="none" stroke="#7c3aed" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                  <circle cx={chart.last[0]} cy={chart.last[1] + 6} r="4.5" fill="#fff" stroke="#7c3aed" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
                </svg>
              </div>

              <div className="flex flex-col rounded-xl border border-slate-200 bg-white p-4 shadow-soft">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-slate-500">QR code</p>
                  <span className="text-[11px] text-slate-400">PNG · SVG</span>
                </div>
                <div className="qr-preview-grid mt-3 flex flex-1 items-center justify-center rounded-lg border border-slate-200 p-3">
                  <svg viewBox={`-2 -2 ${qr.size + 4} ${qr.size + 4}`} className="h-[124px] w-[124px] rounded-sm bg-white" shapeRendering="crispEdges">
                    <path d={qr.d} fill="#112647" />
                  </svg>
                </div>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <div className="flex gap-1.5">
                    {swatches.map((swatch) => (
                      <span key={swatch.name} title={swatch.name} className={cn("flex h-6 w-6 items-center justify-center rounded-full text-white", swatch.tone, swatch.selected && "ring-2 ring-violet-500 ring-offset-2")}>
                        {swatch.selected ? <CheckIcon className="h-3.5 w-3.5" /> : null}
                      </span>
                    ))}
                  </div>
                  <span className="flex items-center gap-1 rounded-md bg-ink-950 px-2 py-1 text-[11px] font-medium text-white"><ArrowDownTrayIcon className="h-3 w-3" />Download</span>
                </div>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-[1.45fr_1fr]">
              <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-soft">
                <p className="text-xs font-medium text-slate-500">Top referrers</p>
                <ul className="mt-3 space-y-2">
                  {referrers.map((referrer) => (
                    <li key={referrer.name} className="relative flex items-center justify-between overflow-hidden rounded-md px-2.5 py-1.5 text-[13px]">
                      <span className="absolute inset-y-0 left-0 rounded-md bg-violet-100/70" style={{ width: `${referrer.share * 2.2}%` }} />
                      <span className="relative truncate">{referrer.name}</span>
                      <span className="relative font-medium tabular-nums">{referrer.share}%</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-soft">
                <p className="text-xs font-medium text-slate-500">Devices</p>
                <div className="mt-4 flex h-2.5 overflow-hidden rounded-full">
                  {devices.map((device) => <span key={device.name} className={device.tone} style={{ width: `${device.share}%` }} />)}
                </div>
                <ul className="mt-4 space-y-2 text-[13px]">
                  {devices.map((device) => (
                    <li key={device.name} className="flex items-center justify-between">
                      <span className="flex items-center gap-2"><span className={cn("h-2 w-2 rounded-full", device.tone)} />{device.name}</span>
                      <span className="font-medium tabular-nums">{device.share}%</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-6 left-4 hidden lg:-left-6 items-center gap-3 rounded-2xl border border-white/10 bg-[#17151f] p-3 pr-5 shadow-2xl sm:flex xl:-left-10">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/15 text-rose-300"><ShieldExclamationIcon className="h-5 w-5" /></span>
        <div>
          <p className="text-[13px] font-semibold text-white">Unsafe destination blocked</p>
          <p className="text-xs text-white/50">http://192.168.0.1/login · private network</p>
        </div>
      </div>
    </div>
  );
}
