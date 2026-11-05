"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { ArrowDownTrayIcon, QrCodeIcon } from "@heroicons/react/24/outline";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Panel } from "@/components/ui/panel";
import { generateStaticQr, QR_PRESETS, type QrPresetId, type StaticQrArtwork } from "@/lib/qr-code";

function downloadArtwork(artwork: StaticQrArtwork, format: "png" | "svg") {
  let blob: Blob;
  if (format === "svg") {
    blob = new Blob([artwork.svg], { type: "image/svg+xml;charset=utf-8" });
  } else {
    const binary = atob(artwork.pngDataUrl.split(",")[1]);
    const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
    blob = new Blob([bytes], { type: "image/png" });
  }

  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = objectUrl;
  anchor.download = `static-qr.${format}`;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
}

const swatches: Record<QrPresetId, string> = {
  classic: "bg-black", navy: "bg-[#112647]", forest: "bg-[#075c48]"
};

export function StaticQrGenerator() {
  const [destination, setDestination] = useState("");
  const [presetId, setPresetId] = useState<QrPresetId>("classic");
  const [artwork, setArtwork] = useState<StaticQrArtwork | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [generating, setGenerating] = useState(false);
  const revision = useRef(0);

  useEffect(() => () => { revision.current += 1; }, []);

  function invalidateArtwork() {
    revision.current += 1;
    setArtwork(null);
    setError(null);
    setGenerating(false);
  }

  async function handleGenerate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const request = ++revision.current;
    setArtwork(null);
    setError(null);
    setGenerating(true);

    try {
      const generated = await generateStaticQr(destination, presetId);
      if (request === revision.current) setArtwork(generated);
    } catch (cause) {
      if (request === revision.current) {
        setError(cause instanceof Error ? cause.message : "Couldn't generate the QR. Please try again.");
      }
    } finally {
      if (request === revision.current) setGenerating(false);
    }
  }

  return (
    <AppShell activePage="qr" showApiStatus={false}>
      <div className="mb-8 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-signal-500">
          Free · No account required
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink-950 sm:text-4xl">
          Your next destination, ready to scan.
        </h1>
        <p className="mt-3 text-base leading-7 text-slate-600">
          Turn a URL into a static QR code for a menu, flyer, or business card.
          Choose a color and download a clean PNG or SVG. Your URL stays in your browser.
        </p>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div className="space-y-6">
          <Panel title="Where should your QR open?" description="Use the complete link to your destination.">
            <form aria-label="Static QR generator" noValidate onSubmit={handleGenerate} className="space-y-6">
              <Field
                id="qr-destination"
                label="Destination URL"
                type="url"
                inputMode="url"
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                maxLength={8192}
                placeholder="https://example.com/menu"
                hint="Include https:// or http://. Query strings and #sections are preserved."
                value={destination}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "qr-error qr-destination-hint" : "qr-destination-hint"}
                onChange={(event) => {
                  invalidateArtwork();
                  setDestination(event.target.value);
                }}
              />

              <fieldset>
                <legend className="text-sm font-medium text-ink-900">Color preset</legend>
                <p className="mt-1 text-xs text-slate-500">Dark colors on a light background for a clear scan.</p>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {QR_PRESETS.map((preset) => (
                    <label key={preset.id} className="cursor-pointer">
                      <input
                        type="radio"
                        name="qr-color"
                        value={preset.id}
                        checked={presetId === preset.id}
                        onChange={() => {
                          invalidateArtwork();
                          setPresetId(preset.id);
                        }}
                        className="peer sr-only"
                      />
                      <span className="flex flex-col items-center gap-2 rounded-lg border border-slate-200 px-2 py-3 text-sm text-slate-600 transition peer-checked:border-signal-500 peer-checked:bg-teal-50 peer-checked:text-ink-950 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-signal-500">
                        <span aria-hidden="true" className={`h-5 w-5 rounded-full ${swatches[preset.id]}`} />
                        {preset.name}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              {error ? (
                <p id="qr-error" role="alert" className="rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </p>
              ) : null}

              <Button type="submit" loading={generating} icon={<QrCodeIcon aria-hidden="true" className="h-5 w-5" />} className="w-full sm:w-auto">
                Generate QR code
              </Button>
            </form>
          </Panel>

          <Panel title="A static QR keeps the URL you choose">
            <p className="text-sm leading-6 text-slate-600">
              The destination is stored directly in the QR image. It can’t be edited after printing,
              and this code doesn’t collect scan analytics. Your downloaded file has no subscription
              or expiry added by Shortner; keep the destination itself online.
            </p>
          </Panel>
        </div>

        <Panel title="Your QR code" description="Ready for digital use or your next print proof.">
          <div aria-busy={generating} className="flex min-h-72 items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50 p-4">
            {artwork ? (
              <Image
                src={artwork.pngDataUrl}
                alt="Generated static QR code"
                width={1024}
                height={1024}
                unoptimized
                className="h-auto w-full max-w-72"
              />
            ) : (
              <div className="py-8 text-center text-slate-400">
                <QrCodeIcon aria-hidden="true" className="mx-auto mb-3 h-16 w-16" />
                <p className="text-sm">{generating ? "Creating your QR…" : "Your QR will appear here"}</p>
              </div>
            )}
          </div>

          <p role="status" className="mt-4 text-sm font-medium text-signal-500">
            {artwork ? "QR ready. Scan it once before you print." : "Generate a QR to enable downloads."}
          </p>
          {artwork ? (
            <div className="mt-3">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Encoded destination</p>
              <p className="mt-1 break-all text-sm text-ink-900">{artwork.payload}</p>
            </div>
          ) : null}

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <Button variant="secondary" disabled={!artwork} onClick={() => artwork && downloadArtwork(artwork, "png")} icon={<ArrowDownTrayIcon aria-hidden="true" className="h-4 w-4" />}>
              Download PNG
            </Button>
            <Button variant="secondary" disabled={!artwork} onClick={() => artwork && downloadArtwork(artwork, "svg")} icon={<ArrowDownTrayIcon aria-hidden="true" className="h-4 w-4" />}>
              Download SVG
            </Button>
          </div>
          <p className="mt-2 text-xs text-slate-500">PNG: 1,024 × 1,024 pixels. SVG: scales for print.</p>
          <p className="mt-5 border-t border-slate-100 pt-4 text-xs leading-5 text-slate-500">
            Before printing a batch, scan the code on your phone and check a proof at the actual print size.
            Keep the light border around the QR clear.
          </p>
        </Panel>
      </div>
    </AppShell>
  );
}
